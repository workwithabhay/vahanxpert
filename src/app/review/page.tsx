import type { Metadata } from "next";
import ReviewContent from "@/components/review/ReviewContent";

export const metadata: Metadata = {
  title: "VahanXpert – Google रिव्यू दें",
  description: "VahanXpert, Nohar के लिए Google पर आसानी से रिव्यू दें।",
};

export default function ReviewPage() {
  return <ReviewContent />;
}