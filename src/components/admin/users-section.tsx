"use client";

import * as React from "react";
import { ShieldCheck, Trophy, User } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth, useCurrentUser } from "@/store/auth";
import { Panel, avatarTone, initials } from "./admin-shared";

export function UsersSection() {
  const users = useAuth((s) => s.users);
  const toggleAdmin = useAuth((s) => s.toggleAdmin);
  const toggleSuspend = useAuth((s) => s.toggleSuspend);
  const current = useCurrentUser();

  const adminCount = users.filter((u) => u.isAdmin).length;
  const suspendedCount = users.filter((u) => u.suspended).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold text-danish-navy">
            Users
          </h2>
          <p className="text-sm text-muted-foreground">
            {users.length} account{users.length === 1 ? "" : "s"} · {adminCount}{" "}
            admin{adminCount === 1 ? "" : "s"} · {suspendedCount} suspended
          </p>
        </div>
      </div>

      <Panel
        title="All accounts"
        description="Manage roles and access for registered travelers."
        className="overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-3 py-2.5 font-medium">User</th>
                <th className="px-3 py-2.5 font-medium">Role</th>
                <th className="px-3 py-2.5 font-medium">Points</th>
                <th className="px-3 py-2.5 font-medium">Status</th>
                <th className="px-3 py-2.5 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const isSelf = current?.id === u.id;
                return (
                  <tr
                    key={u.id}
                    className={cn(
                      "border-b border-border/70 last:border-0",
                      u.suspended && "opacity-60"
                    )}
                  >
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          {u.avatar && <AvatarImage src={u.avatar} alt={u.fullName} />}
                          <AvatarFallback
                            className={cn(
                              "text-xs font-semibold",
                              avatarTone(u.id)
                            )}
                          >
                            {initials(u.fullName)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 font-medium text-danish-navy">
                            {u.fullName}
                            {isSelf && (
                              <span className="rounded-full bg-danish-navy-soft px-1.5 py-0.5 text-[10px] font-semibold text-danish-navy">
                                You
                              </span>
                            )}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {u.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      {u.isAdmin ? (
                        <Badge className="border-transparent bg-danish-red-soft text-danish-red">
                          <ShieldCheck className="mr-1 h-3 w-3" />
                          Admin
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          <User className="mr-1 h-3 w-3" />
                          User
                        </Badge>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-1 font-medium text-danish-navy">
                        <Trophy className="h-3.5 w-3.5 text-amber-500" />
                        {u.loyaltyPoints.toLocaleString("en-US")}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      {u.suspended ? (
                        <Badge className="border-transparent bg-danish-red-soft text-danish-red">
                          Suspended
                        </Badge>
                      ) : (
                        <Badge className="border-transparent bg-emerald-100 text-emerald-700">
                          Active
                        </Badge>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleAdmin(u.id)}
                        >
                          {u.isAdmin ? "Revoke admin" : "Make admin"}
                        </Button>
                        <Button
                          size="sm"
                          variant={u.suspended ? "ghost" : "outline"}
                          className={cn(
                            !u.suspended && "text-danish-red hover:bg-danish-red-soft"
                          )}
                          disabled={isSelf}
                          title={
                            isSelf
                              ? "You can't suspend your own account"
                              : undefined
                          }
                          onClick={() => toggleSuspend(u.id)}
                        >
                          {u.suspended ? "Unsuspend" : "Suspend"}
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
