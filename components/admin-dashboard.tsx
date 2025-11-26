"use client"

import { useState } from "react"
import Image from "next/image"     // ✅ FIXED IMPORT

import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  Bell,
  Search,
  Menu,
  MessageSquare,
  BarChart3,
  FolderKanban,
  MessageCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { IssueFeed } from "@/components/issue-feed"
import { ProposalEditor } from "@/components/proposal-editor"
import { ProjectTracker } from "@/components/project-tracker"
import { cn } from "@/lib/utils"

export function AdminDashboard() {
  const [activeTab, setActiveTab] =
    useState<"issues" | "proposals" | "projects">("issues")
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background flex">

      {/* Sidebar */}
      <aside className="w-64 bg-gray-50/50 border-r border-sidebar-border hidden md:flex flex-col fixed h-full z-10">
        
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-primary-foreground shadow-sm overflow-hidden relative">
              {/* ✅ FIXED IMAGE USAGE */}
              <Image
                src="/icon/icon.png"
                alt="Logo"
                fill
                className="object-cover"
              />
            </div>
            Hamro Chautari
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start gap-3 font-medium",
              activeTab === "issues"
                ? "bg-sidebar-accent text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
            onClick={() => setActiveTab("issues")}
          >
            <MessageSquare className="w-5 h-5" />
            Citizen Issues
            <Badge className="ml-auto bg-primary/10 text-primary hover:bg-primary/20 border-none">
              12
            </Badge>
          </Button>

          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start gap-3 font-medium",
              activeTab === "proposals"
                ? "bg-sidebar-accent text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
            onClick={() => setActiveTab("proposals")}
          >
            <FileText className="w-5 h-5" />
            Proposals
          </Button>

          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start gap-3 font-medium",
              activeTab === "projects"
                ? "bg-sidebar-accent text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
            onClick={() => setActiveTab("projects")}
          >
            <FolderKanban className="w-5 h-5" />
            Active Projects
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground"
          >
            <BarChart3 className="w-5 h-5" />
            Analytics
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground"
          >
            <Users className="w-5 h-5 text-primary" />
            Community
          </Button>
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground"
          >
            <Settings className="w-5 h-5 text-primary" />
            Settings
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 bg-white">

        {/* Header */}
        <header className="h-16 bg-card border-b border-border px-6 flex items-center justify-between sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold">
              {activeTab === "issues" && "Community Issues & AI Insights"}
              {activeTab === "proposals" && "Budget Proposals"}
              {activeTab === "projects" && "Project Tracking"}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="pl-9 bg-background border-muted-foreground/20"
              />
            </div>

            <Button
              size="icon"
              className="rounded-full bg-[#75A3C8] hover:bg-[#75A3C8]/90 w-10 h-10 border-none shadow-none"
            >
              <MessageCircle className="w-5 h-5 text-[#2D3F7B] fill-[#2D3F7B]" />
            </Button>

            <Button
              size="icon"
              className="relative rounded-full bg-[#75A3C8] hover:bg-[#75A3C8]/90 w-10 h-10 border-none shadow-none"
            >
              <Bell className="w-5 h-5 text-[#2D3F7B] fill-[#2D3F7B]" />
              <span className="absolute top-2.5 right-3 w-2 h-2 bg-[#2D3F7B] rounded-full border-[1.5px] border-[#75A3C8]" />
            </Button>

            <div className="rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-medium text-sm shadow-sm w-10 h-10">
              DS
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 max-w-7xl mx-auto text-secondary border-0">
          {activeTab === "issues" && (
            <IssueFeed
              onCreateProposal={(issueId) => {
                setSelectedIssue(issueId)
                setActiveTab("proposals")
              }}
            />
          )}

          {activeTab === "proposals" && (
            <ProposalEditor
              initialIssueId={selectedIssue}
              onBack={() => setActiveTab("issues")}
            />
          )}

          {activeTab === "projects" && <ProjectTracker />}
        </div>
      </main>
    </div>
  )
}
