"use client"

import { MoreHorizontal, Clock, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export function ProjectTracker() {
  const projects = [
    {
      id: 1,
      title: "Cycle Lane Separator in Lalitpur Ringroad",
      status: "In Progress",
      progress: 65,
      budget: "रु 2,20,000",
      spent: "रु 1,28,000",
      deadline: "Dec 15, 2025",
      updates: 12,
      department: "Transportation",
    },
    {
      id: 2,
      title: "Madan Bhandari Park Renovation",
      status: "Planning",
      progress: 15,
      budget: "रु 450,000",
      spent: "रु 30,500",
      deadline: "Mar 01, 2026",
      updates: 3,
      department: "Parks & Rec",
    },
    {
      id: 3,
      title: "School District Solar Installation",
      status: "Completed",
      progress: 100,
      budget: "रु 280,000",
      spent: "रु 275,000",
      deadline: "Oct 30, 2025",
      updates: 24,
      department: "Energy",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Active Projects</h2>
          <p className="text-muted-foreground">Track progress and budget utilization for funded initiatives.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <ArrowUpRight className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Budget Allocated</CardTitle>
            <div className="text-2xl font-bold">रु 850,000</div>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-primary">+12% from last quarter</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Projects</CardTitle>
            <div className="text-2xl font-bold">12</div>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-secondary">4 nearing completion</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Community Engagement</CardTitle>
            <div className="text-2xl font-bold">1,240</div>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-secondary">Votes and comments this month</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{project.department}</Badge>
                    {project.status === "Completed" ? (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Completed</Badge>
                    ) : project.status === "In Progress" ? (
                      <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">In Progress</Badge>
                    ) : (
                      <Badge variant="secondary">Planning</Badge>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Due {project.deadline}
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Budget Spent</div>
                    <div className="font-medium">
                      {project.spent} <span className="text-muted-foreground">/ {project.budget}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Public Updates</div>
                    <div className="font-medium">{project.updates} posted</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
