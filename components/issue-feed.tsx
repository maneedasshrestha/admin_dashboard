"use client"

import { useState } from "react"
import { ArrowUp, MessageCircle, Sparkles, MapPin, Calendar, ChevronDown, ChevronUp, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface IssueFeedProps {
  onCreateProposal: (issueId: string) => void
}

export function IssueFeed({ onCreateProposal }: IssueFeedProps) {
  // Mock data for AI grouped issues
  const issueGroups = [
    {
      id: "group-1",
      title: "Prithivi Highway Pothole Repairs",
      category: "Infrastructure",
      priorityScore: 92,
      status: "Critical",
      summary: "Multiple reports of severe potholes causing vehicle damage on Prithivi Highway",
      reportCount: 45,
      lastUpdated: "2 hours ago",
      location: "Khurkot",
      reports: [
        { id: 1, user: "Pradip Khadka", text: "Huge pothole on Khurkot area, nearly popped my tire.", time: "2h ago" },
        { id: 2, user: "Sajan Shrestha", text: "Road condition is terrible near the Mangaltar.", time: "4h ago" },
        { id: 3, user: "Dipendra Singh", text: "Traffic slowing down due to road damage between Mangaltar and Khurkot", time: "5h ago" },
      ],
    },
    {
      id: "group-2",
      title: "Gwarko Lightining Improvement",
      category: "Safety",
      priorityScore: 78,
      status: "High",
      summary: "Residents requesting better lighting in Gwarko for road safety during night time.",
      reportCount: 28,
      lastUpdated: "1 day ago",
      location: "Central Park",
      reports: [
        { id: 4, user: "Sumana Karki", text: "Too dark to cross road after 6pm.", time: "1d ago" },
        { id: 5, user: "Manish Nepal", text: "Need more street lamps on roads to ensure safety", time: "1d ago" },
      ],
    },
    {
      id: "group-3",
      title: "Community Center WiFi Upgrade",
      category: "Public Services",
      priorityScore: 65,
      status: "Medium",
      summary: "Complaints about slow and unreliable internet connection at the public library and community center.",
      reportCount: 15,
      lastUpdated: "3 days ago",
      location: "TU Central Library",
      reports: [],
    },
  ]

  const [expandedGroup, setExpandedGroup] = useState<string | null>("group-1")

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[rgba(45,63,123,1)]">Priority Issues</h2>
          <p className="text-muted-foreground">AI-grouped citizen reports ranked by community impact.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent text-[rgba(45,63,123,1)]">
            <Clock className="w-4 h-4" />
            Time Range: Last 7 Days
          </Button>
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Sparkles className="w-4 h-4" />
            Refresh AI Analysis
          </Button>
        </div>
      </div>

      <div className="grid gap-6 opacity-100 border-muted text-primary">
        {issueGroups.map((group) => (
          <Card
            key={group.id}
            className={cn(
              "transition-all shadow-lg border-l-blue-500 flex flex-row overflow-hidden border-l-4 border-primary",
            )}
          >
            <div className="flex-1 flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="secondary"
                        className="bg-secondary/10 text-secondary hover:bg-secondary/20 border-none"
                      >
                        {group.category}
                      </Badge>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {group.location}
                      </span>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {group.lastUpdated}
                      </span>
                    </div>
                    <CardTitle className="text-xl text-[rgba(45,63,123,1)]">{group.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pb-3">
                <div className="bg-gray-50/30 p-4 rounded-lg border border-border/50">
                  <div className="flex gap-3">
                    <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-foreground">AI Summary</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{group.summary}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{group.reportCount}</span> Reports
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUp className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-600">High Engagement</span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="pt-3 border-t bg-gray-50/20 flex justify-between items-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpandedGroup(expandedGroup === group.id ? null : group.id)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {expandedGroup === group.id ? (
                    <>
                      Hide Reports <ChevronUp className="ml-2 w-4 h-4" />
                    </>
                  ) : (
                    <>
                      View {group.reportCount} Reports <ChevronDown className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>

                <Button
                  onClick={() => onCreateProposal(group.id)}
                  className="hover:bg-secondary/90 text-white shadow-sm bg-primary"
                >
                  Draft Proposal
                </Button>
              </CardFooter>

              {expandedGroup === group.id && group.reports.length > 0 && (
                <div className="border-t px-6 py-4 bg-gray-50/20 space-y-3 animate-in slide-in-from-top-2 duration-200">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">Recent Citizen Reports</h4>
                  {group.reports.map((report) => (
                    <div
                      key={report.id}
                      className="flex gap-3 items-start p-3 bg-background rounded-md border shadow-sm"
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold shrink-0">
                        {report.user.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">{report.user}</span>
                          <span className="text-xs text-muted-foreground">{report.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{report.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Priority Score Section */}
            <div className="w-32 md:w-48 border-l flex flex-col items-center justify-center p-4 bg-card">
              <div className="text-6xl font-bold text-primary">{group.priorityScore}</div>
              <div className="text-xs font-medium uppercase tracking-wider mt-2 text-center text-secondary">
                Priority Score
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
