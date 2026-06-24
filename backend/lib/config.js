import 'dotenv/config';

const EMAIL_ID = process.env.EMAIL_ID ?? 'REPLACE_ME@college.edu';
const COLLEGE_ROLL_NUMBER = process.env.COLLEGE_ROLL_NUMBER ?? 'REPLACE_ME_ROLL';
const USER_FULL_NAME = process.env.USER_FULL_NAME ?? 'yourname';
const USER_DOB_DDMMYYYY = process.env.USER_DOB_DDMMYYYY ?? '01012000';

/**
 * Builds user_id as fullname_ddmmyyyy — lowercase name with spaces removed.
 */
export function buildUserId() {
  const normalizedName = USER_FULL_NAME.toLowerCase().replace(/\s+/g, '');
  return `${normalizedName}_${USER_DOB_DDMMYYYY}`;
}

export function getIdentityFields() {
  return {
    user_id: buildUserId(),
    email_id: EMAIL_ID,
    college_roll_number: COLLEGE_ROLL_NUMBER,
  };
}
