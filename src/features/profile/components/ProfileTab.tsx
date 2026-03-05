import { useState, useRef } from "react";
import { useMyProfile } from "../api/useMyProfile";
import { useUpdateProfile } from "../api/useUpdateProfile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Camera } from "lucide-react";
import { UserAvatar } from "@/components/shared/UserAvatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function ProfileTab() {
  const { data, isLoading } = useMyProfile();
  const updateProfile = useUpdateProfile();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const user = data?.data?.profile;
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const openEditModal = () => {
    if (user) {
      setName(user.name);
      setPhone(user.phone || "");
      setPhotoPreview(null);
      setPhotoFile(null);
    }
    setIsEditing(true);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("phone", phone);
    if (photoFile) formData.append("profilePhoto", photoFile);

    updateProfile.mutate(formData, {
      onSuccess: () => setIsEditing(false),
    });
  };

  if (isLoading) return <LoadingSpinner />;
  if (!user) return null;

  return (
    <div>
      <h2 className="text-md font-bold text-foreground mb-4">Profile</h2>

      <div className="rounded-xl border border-border p-6 max-w-lg space-y-5">
        {/* Avatar */}
        <div className="relative w-fit">
          <UserAvatar
            user={user}
            className="w-16 h-16 border-2 border-border"
            fallbackClassName="text-lg"
          />
        </div>

        {/* Info Rows */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Name</span>
            <span className="text-foreground font-medium">{user.name}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Email</span>
            <span className="text-foreground font-medium">{user.email}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Nomor Handphone</span>
            <span className="text-foreground font-medium">
              {user.phone || "-"}
            </span>
          </div>
        </div>

        {/* Update Button */}
        <Button
          onClick={openEditModal}
          className="rounded-full w-full h-11 font-semibold"
        >
          Update Profile
        </Button>
      </div>

      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Update Profile</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 pt-4">
            {/* Avatar Update */}
            <div className="flex justify-center">
              <div className="relative w-fit">
                <UserAvatar
                  user={{
                    name: name || user.name,
                    profilePhoto: photoPreview || user.profilePhoto,
                  }}
                  className="w-24 h-24 border-2 border-border"
                  fallbackClassName="text-3xl"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition shadow-sm"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Nomor Handphone</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <Button
                onClick={handleSave}
                disabled={updateProfile.isPending || !name.trim()}
                className="rounded-full w-full h-11 font-semibold mt-2"
              >
                {updateProfile.isPending ? "Saving..." : "Save"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
