import { answerSound } from "@/lib/soundAnswer";
import { adminService } from "@/services/admin.services";

/** Any recording, for a Super Admin only. */
export const GET = (request: Request, { params }: RouteContext<"/[lang]/admin/voices/[id]/sound">) => answerSound(request, params, adminService.voiceSound);
