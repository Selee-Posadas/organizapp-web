// src/home/layouts/HomeLayout.tsx
import { CustomSidebar } from "@/components/custom/CustomSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Outlet } from "react-router";

export const HomeLayout = () => {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <CustomSidebar />
        <main className="flex-1 flex flex-col min-w-0">

          <header className="h-14 border-b-3 border-brutal-border bg-surface flex items-center px-4 sticky top-0 z-10">
            <SidebarTrigger className="border-2 border-brutal-border shadow-brutal active:shadow-none hover:bg-accent-primary/65" />
            <div className="ml-4 h-full border-l border-brutal-border mx-2" />
            <h1 className="font-heading uppercase text-sm tracking-widest">Panel de Control</h1>
          </header>

          <div className="flex-1 overflow-auto bg-background">
            <Outlet />
          </div>

          <footer className="p-4 border-t-3 border-brutal-border bg-surface text-center">
            <p className="font-heading text-[10px] uppercase tracking-widest text-brutal-text">
              OrganizApp © 2026 • Keep Planning, Keep Growing
            </p>
          </footer>
        </main>
      </div>
    </SidebarProvider>
  );
};