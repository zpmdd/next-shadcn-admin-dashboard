import "server-only";
import type { Role } from "@/app/(main)/dashboard/roles/_components/roles-table/data";
import type { UserRow } from "@/app/(main)/dashboard/users/_components/data";

import { db } from "./database";

export async function listUsers() {
  const { rows } = await db().query<UserRow>(`SELECT email,name,role,status,team,workspaces AS workspace,
    to_char(joined_at AT TIME ZONE 'Asia/Shanghai','DD Mon YYYY, FMHH12:MI AM') AS "joinedDate",
    greatest(0,floor(extract(epoch FROM (now()-last_active_at))/60))::integer AS "lastActive"
    FROM users ORDER BY joined_at DESC,email`);
  return rows;
}
export async function listRoles() {
  const { rows } =
    await db().query<Role>(`SELECT r.name AS role,r.role_group AS "group",r.access_level AS "accessLevel",
    count(u.id)::integer AS users,r.permission_sets AS "permissionSets",to_char(r.review_date,'Mon FMDD, YYYY') AS "lastReview",
    r.owner,r.status FROM roles r LEFT JOIN users u ON r.name=u.role GROUP BY r.name ORDER BY r.name`);
  return rows;
}
