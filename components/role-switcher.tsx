"use client"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRole } from "@/hooks/use-role"

type Props = {
  size?: "sm" | "md"
}

export function RoleSwitcher({ size = "md" }: Props) {
  const { role, setRole } = useRole()
  const router = useRouter()
  const pathname = usePathname()

  function handleChange(next: "admin" | "user") {
    setRole(next)
    if (pathname?.startsWith("/admin") || pathname?.startsWith("/user")) {
      router.push(next === "admin" ? "/admin" : "/user")
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Label className="text-xs">Role</Label>
      <Select value={role} onValueChange={(v: "admin" | "user") => handleChange(v)}>
        <SelectTrigger className={size === "sm" ? "h-8 w-[120px]" : "h-9 w-[140px]"}>
          <SelectValue placeholder="Select role" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="admin">Admin</SelectItem>
          <SelectItem value="user">User</SelectItem>
        </SelectContent>
      </Select>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleChange(role === "admin" ? "user" : "admin")}
        aria-label="Toggle role"
      >
        Switch
      </Button>
    </div>
  )
}
