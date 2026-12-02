"use client"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "#/components/ui/sidebar.tsx"

import type * as React from "react"

export function NavSecondary({
  items,
  ...properties
}: React.ComponentPropsWithoutRef<typeof SidebarGroup> & {
  items: {
    title: string
    icon: React.ReactNode
    url: string
  }[]
}) {
  return (
    <SidebarGroup {...properties}>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton render={<a href={item.url} />}>
                {item.icon}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
