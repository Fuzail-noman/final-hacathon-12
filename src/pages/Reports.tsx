import { useEffect, useState } from "react";
import { FileText, Calendar, Download, Trash2, MessageSquare } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Reports() {
  const [reports, setReports] = useState([]);

  // Load reports from localStorage
  useEffect(() => {
    const storedReports = JSON.parse(localStorage.getItem("healthmate_reports") || "[]");
    setReports(storedReports);
  }, []);

  // Delete report
  const handleDelete = (id) => {
    const updated = reports.filter((r) => r.id !== id);
    setReports(updated);
    localStorage.setItem("healthmate_reports", JSON.stringify(updated));
  };

  // ✅ Download report files
  const handleDownload = (report) => {
    if (report.files && report.files.length > 0) {
      report.files.forEach((f) => {
        const link = document.createElement("a");
        link.href = f.base64;
        link.download = f.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    } else {
      alert("No downloadable files found for this report.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">My Reports</h1>
        <p className="text-muted-foreground">
          Access, download, and manage your uploaded medical reports
        </p>
      </div>

      {/* Report List */}
      <div className="grid gap-4">
        {reports.map((report) => (
          <Card key={report.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{report.name}</CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {report.date}
                      </span>
                      <span>{report.size}</span>
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="secondary">{report.type}</Badge>
              </div>
            </CardHeader>

            <CardContent>
              {/* ✅ Feedback Section */}
              {report.notes && (
                <div className="bg-muted/50 rounded-md p-3 mb-3">
                  <div className="flex items-center gap-2 mb-1">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    <span className="font-medium text-sm text-primary">Feedback</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{report.notes}</p>
                </div>
              )}

              {/* ✅ Action Buttons */}
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleDownload(report)}>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>

                <Button variant="outline" size="sm" onClick={() => alert("View coming soon!")}>
                  View
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive"
                  onClick={() => handleDelete(report.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {reports.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No reports uploaded yet</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
