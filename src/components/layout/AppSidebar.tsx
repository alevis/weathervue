import { Home, Thermometer, CloudRain, Wind, Sun, Moon, Sparkles } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";

const menuItems = [
  { title: "Overview", url: "/", icon: Home },
  { title: "Temperature", url: "/temperature", icon: Thermometer },
  { title: "Precipitation", url: "/precipitation", icon: CloudRain },
  { title: "Wind Analysis", url: "/wind", icon: Wind },
];

export function AppSidebar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Sidebar className="border-r border-border/50 bg-sidebar-background">
      <SidebarHeader className="p-6 pb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/25">
            <Sparkles className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-extrabold text-xl text-foreground tracking-tight">WeatherVue</h1>
            <p className="text-xs text-muted-foreground font-medium">Smart Dashboard</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70 px-4 mb-2 font-semibold">
            Dashboards
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-2 space-y-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-all duration-200"
                      activeClassName="bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground shadow-lg shadow-primary/25"
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-semibold">{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <Button
          variant="outline"
          size="lg"
          onClick={toggleTheme}
          className="w-full justify-start gap-3 rounded-2xl h-14 border-border/50 hover:bg-secondary font-semibold"
        >
          {theme === "light" ? (
            <>
              <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
                <Moon className="w-5 h-5" />
              </div>
              <span>Dark Mode</span>
            </>
          ) : (
            <>
              <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
                <Sun className="w-5 h-5" />
              </div>
              <span>Light Mode</span>
            </>
          )}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
