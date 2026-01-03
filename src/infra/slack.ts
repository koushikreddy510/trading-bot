import axios from "axios";

export const notifySlack = async (text: string) => {
  if (!process.env.SLACK_WEBHOOK_URL) return;
  await axios.post(process.env.SLACK_WEBHOOK_URL, { text });
};
