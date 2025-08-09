import { REQUEST_ID_CHARACTERS } from '@/backend/consts';

export const generateRandomString = (length: number) => {
  let result = '';
  for (let i = 0; i < length; i += 1) {
    result += REQUEST_ID_CHARACTERS.charAt(Math.floor(Math.random() * REQUEST_ID_CHARACTERS.length));
  }
  return result;
};

export const generateRequestId = () => {
  return `${generateRandomString(3)}-${generateRandomString(3)}-${generateRandomString(3)}`;
};
