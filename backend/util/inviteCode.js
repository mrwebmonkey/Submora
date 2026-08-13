// backend/util/inviteCode.js
import * as referralCodeGenerator from "referral-codes";

export function generateReferralCode(length = 6) {
  const [code] = referralCodeGenerator.generate({
    length,
    count: 1,
    charset: referralCodeGenerator.charset("alphanumeric"),
  });

  return code;
}
