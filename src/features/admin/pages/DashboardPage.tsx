import { useSearchParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Navbar } from "@/components/shared/Navbar";
import { AdminBorrowedTab } from "../components/AdminBorrowedTab";
import { AdminUserListTab } from "../components/AdminUserListTab";
import { AdminBookListTab } from "../components/AdminBookListTab";

const TABS = [
  { value: "borrowed", label: "Borrowed List" },
  { value: "users", label: "User" },
  { value: "books", label: "Book List" },
] as const;

export function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "borrowed";

  const handleTabChange = (value: string) => {
    setSearchParams({ tab: value });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="mb-6 p-2 h-12!">
            {TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className="px-6 py-4">
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="borrowed">
            <AdminBorrowedTab />
          </TabsContent>
          <TabsContent value="users">
            <AdminUserListTab />
          </TabsContent>
          <TabsContent value="books">
            <AdminBookListTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
