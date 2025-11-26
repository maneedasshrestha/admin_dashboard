"use client"

import { useState } from "react"
import { ArrowLeft, Save, Send, Paperclip, DollarSign, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

interface ProposalEditorProps {
  initialIssueId: string | null
  onBack: () => void
}

export function ProposalEditor({ initialIssueId, onBack }: ProposalEditorProps) {
  const [title, setTitle] = useState(initialIssueId ? "Infrastructure Repair: Main St Potholes" : "")

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-primary">New Budget Proposal</h2>
            <p className="text-muted-foreground">Drafting proposal for FY 2025-Q3 Cycle</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent text-primary">
            <Save className="w-4 h-4" />
            Save Draft
          </Button>
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Send className="w-4 h-4" />
            Submit for Review
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="text-lg font-medium"
                  placeholder="Enter a clear, descriptive title"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="problem">Problem Statement</Label>
                <div className="bg-gray-50/20 p-4 rounded-sm border text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-primary">AI Suggestion:</span> Based on 45 citizen reports, the
                  primary issue is vehicle damage and traffic congestion caused by severe road degradation on Prithivi Highway
                </div>
                <Textarea
                  id="problem"
                  className="min-h-[120px]"
                  placeholder="Describe the issue this proposal addresses..."
                  defaultValue="The current state of Prithive Highway (between Mangaltar and Khurkot) presents a significant safety hazard to motorists and Passengers. Multiple deep potholes have been reported, causing vehicle damage and forcing traffic to slow dangerously."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="solution">Proposed Solution</Label>
                <Textarea
                  id="solution"
                  className="min-h-[150px]"
                  placeholder="Outline the proposed project plan..."
                  defaultValue="We propose a complete resurfacing of the affected road. This includes:
1. Milling the existing surface
2. Repairing the base layer where necessary
3. Laying new asphalt
4. Restriping all lane markers and crosswalks"
                />
              </div>

              <div className="space-y-2">
                <Label>Attachments</Label>
                <div className="border-2 border-dashed rounded-md p-6 flex flex-col items-center justify-center text-muted-foreground hover:bg-gray-50/30 transition-colors cursor-pointer">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-2">
                    <Paperclip className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-medium">Drag files here or click to upload</p>
                  <p className="text-xs">PDF, DOCX, JPG up to 10MB</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Budget & Timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="budget">Estimated Budget</Label>
                <div className="relative">
                  
                  <Input id="budget" className="pl-9" placeholder="0.00" defaultValue="रु 4,50,000" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeline">Estimated Duration</Label>
                <div className="relative">
                  <Calendar className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input id="timeline" className="pl-9" placeholder="e.g. 3 months" defaultValue="2 weeks" />
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Department</Label>
                <select className="w-full h-10 rounded-sm border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <option>Public Works</option>
                  <option>Parks & Recreation</option>
                  <option>Transportation</option>
                  <option>Public Safety</option>
                </select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Impact Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Beneficiaries</span>
                <span className="font-medium">~12,000 Residents</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Priority Score</span>
                <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 border-none">
                  High (92)
                </Badge>
              </div>

              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Alignment with City Goals</span>
                  <span>85%</span>
                </div>
                <div className="h-2 bg-muted rounded-md overflow-hidden">
                  <div className="h-full bg-primary w-[85%]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
