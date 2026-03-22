import { Link, useLocation } from "react-router";
import { ChevronRight, LogOut, UserCircle2 } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarGroup,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useAuthStore } from "@/auth/store/auth.store";
import { navigationRoutes } from "@/routes/navigation.routes";

export const CustomSidebar = () => {
  const { user, logout } = useAuthStore();
  const { pathname } = useLocation();

  return (
    <Sidebar className="border-r-3 border-brutal-border bg-surface">
      <SidebarHeader className="p-2.75 border-b-3 border-brutal-border">
        <Link to="/" className="flex items-center gap-3">
          <div className="size-8 bg-accent-primary border-2 border-brutal-border rounded-brutal flex items-center justify-center font-heading text-xl shadow-[2px_2px_0px_0px_var(--color-border)]">
            O
          </div>
          <span className="font-heading text-xl uppercase tracking-tighter">
            Organiz<span className="text-accent-danger">App</span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className="gap-1 px-2">
            {navigationRoutes.map((item) => {
              const hasSubItems = item.subItems && item.subItems.length > 0;

              if (!hasSubItems) {
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.url}
                      className="font-heading uppercase text-xs h-10 hover:bg-accent-primary/40 active:translate-x-1 transition-all"
                    >
                      <Link to={item.url} className="hover:bg-accent-primary">
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              }

              return (
                <Collapsible
                  key={item.title}
                  asChild
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton className="font-heading uppercase text-xs h-10 hover:bg-accent-primary/40 transition-all">
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub className="border-l-3 border-brutal-border ml-4 py-1 gap-1">
                        {item.subItems?.map((sub) => (
                          <SidebarMenuSubItem key={sub.title}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={pathname === sub.url}
                              className="font-body text-[13px] hover:text-accent-danger transition-colors"
                            >
                              <Link to={sub.url}>{sub.title}</Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t-3 border-brutal-border p-4 bg-background/40">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="size-10 rounded-full border-2 border-brutal-border bg-accent-tertiary flex items-center justify-center overflow-hidden shadow-brutal">
            {user?.avatarId ? (
              <img
                src={user.avatarId}
                alt="avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <UserCircle2 className="size-7 text-brutal-text" />
            )}
          </div>
          <div className="flex flex-col truncate">
            <span className="font-heading text-[13px] uppercase leading-none truncate">
              {user?.name || "Usuario"}
            </span>
            <span className="text-[10px] text-muted-foreground font-technical uppercase">
              {user?.email || ""}
            </span>
          </div>
        </div>

        {user?.name && (
          <SidebarMenuButton
            onClick={logout}
            className="font-heading uppercase text-[10px] h-8 hover:bg-accent-danger/40 transition-all"
          >
            <LogOut className="size-3" />
            <span>Cerrar Sesión</span>
          </SidebarMenuButton>
        )}
      </SidebarFooter>
    </Sidebar>
  );
};
