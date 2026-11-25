import { analyzeLetter } from "@/lib/ai";
import { errorResponse } from "@/lib/api";
import { readLetterForm } from "@/lib/letter-input";

export const maxDuration = 300;

export async function POST(request: Request) {
  try {
    const { pages, language } = await readLetterForm(await request.formData());
    return Response.json({ explanation: await analyzeLetter(pages, language), language });
  } catch (error) {
    return errorResponse(error);
  }
}
