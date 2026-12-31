import { answerSound } from "@/lib/soundAnswer";
import { voiceService } from "@/services/voice.services";

/** A recording of the customer who asks. */
export const GET = (request: Request, { params }: RouteContext<"/[lang]/dashboard/voices/[id]/sound">) => answerSound(request, params, voiceService.sound);
