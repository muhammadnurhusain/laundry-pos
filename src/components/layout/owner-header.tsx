"use client";

import { Bell, Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { branches } from "@/lib/data/dummy";

interface OwnerHeaderProps {
  title: string;
  subtitle?: string;
  onMenuClick?: () => void;
}

export function OwnerHeader({ title, subtitle, onMenuClick }: OwnerHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:px-6">
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick}>
        <Menu className="h-5 w-5" />
      </Button>
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-semibold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>
      <div className="hidden items-center gap-3 md:flex">
        <div className="relative w-56">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Cari order, pelanggan..." className="h-9 pl-8" />
        </div>
        <Select defaultValue="b1">
          <SelectTrigger className="h-9 w-[180px]">
            <SelectValue placeholder="Cabang" />
          </SelectTrigger>
          <SelectContent>
            {branches.map((b) => (
              <SelectItem key={b.id} value={b.id}>
                {b.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button variant="ghost" size="icon" className="relative">
        <Bell className="h-4 w-4" />
        <Badge className="absolute -right-0.5 -top-0.5 h-4 min-w-4 px-1 text-[10px]">3</Badge>
      </Button>
      <Avatar className="h-8 w-8">
        <AvatarFallback className="bg-primary/10 text-xs text-primary">SP</AvatarFallback>
      </Avatar>
    </header>
  );
}
