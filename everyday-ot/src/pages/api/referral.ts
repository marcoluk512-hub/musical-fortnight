import type { NextApiRequest, NextApiResponse } from "next";

export type ReferralPayload = {
  [key: string]: unknown;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ success: boolean; message: string }>
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  try {
    const payload: ReferralPayload = req.body;

    console.log("📥 New referral submission", payload);
    // TODO: Integrate secure email sending or database storage here.

    return res
      .status(200)
      .json({ success: true, message: "Referral received" });
  } catch (error) {
    console.error("Referral API error", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
}
