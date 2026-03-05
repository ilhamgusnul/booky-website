import { useSearchParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileTab } from "../components/ProfileTab";
import { BorrowedListTab } from "../components/BorrowedListTab";
import { ReviewsTab } from "../components/ReviewsTab";

const TABS = [
  { value: "profile", label: "Profile" },
  { value: "borrowed", label: "Borrowed List" },
  { value: "reviews", label: "My Reviews" },
] as const;

export function ProfilePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "profile";

  const handleTabChange = (value: string) => {
    setSearchParams({ tab: value });
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-display-sm sm:text-display-md font-bold text-foreground mb-6">
        My Profile
      </h1>

      <Tabs value={activeTab} onValueChange={handleTabChange}>
        <TabsList className="mb-6 p-2 h-12!">
          {TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="px-6 py-4">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="profile">
          <ProfileTab />
        </TabsContent>
        <TabsContent value="borrowed">
          <BorrowedListTab />
        </TabsContent>
        <TabsContent value="reviews">
          <ReviewsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
