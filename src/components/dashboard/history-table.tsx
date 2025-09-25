import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Search, History } from "lucide-react";

interface HistoryItem {
  id: string;
  platform: "facebook" | "gumtree";
  title: string;
  price: string;
  location: string;
  publishedAt: string;
  url: string;
}

interface HistoryTableProps {
  items: HistoryItem[];
  isLoading?: boolean;
}

export function HistoryTable({ items, isLoading }: HistoryTableProps) {
  const [searchFilter, setSearchFilter] = useState("");

  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
    item.location.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-AU", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getPlatformBadge = (platform: string) => {
    const config = {
      facebook: { variant: "default" as const, label: "Facebook", color: "bg-blue-500" },
      gumtree: { variant: "secondary" as const, label: "Gumtree", color: "bg-green-500" }
    };
    
    return config[platform as keyof typeof config] || config.facebook;
  };

  if (isLoading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5 text-primary" />
            Recent Listings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading history...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          Recent Listings
        </CardTitle>
        <CardDescription>
          Latest {items.length} items found matching your search criteria
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by title or location..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="pl-10"
          />
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-8">
            <History className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">
              {searchFilter ? "No items match your search" : "No items found yet"}
            </p>
          </div>
        ) : (
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Platform</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Published</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item) => {
                  const platformConfig = getPlatformBadge(item.platform);
                  return (
                    <TableRow key={item.id} className="hover:bg-muted/30">
                      <TableCell>
                        <Badge variant={platformConfig.variant} className="text-xs">
                          {platformConfig.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium max-w-[300px]">
                        <div className="truncate" title={item.title}>
                          {item.title}
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-primary">
                        {item.price}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.location}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {formatDate(item.publishedAt)}
                      </TableCell>
                      <TableCell>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted transition-colors"
                          title="Open listing"
                        >
                          <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-primary" />
                        </a>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}