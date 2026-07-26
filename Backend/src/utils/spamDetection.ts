export const isDuplicateSubmission = async (
  email: string,
  text: string,
  minutes: number = 5,
): Promise<boolean> => {
  const { Testimonial } = await import("../models/Testimonial");

  const timeThreshold = new Date(Date.now() - minutes * 60 * 1000);

  const duplicate = await Testimonial.findOne({
    email: email.toLowerCase(),
    text: text.trim(),
    createdAt: { $gte: timeThreshold },
  });

  return !!duplicate;
};

export const hasExcessiveSubmissions = async (
  email: string,
  maxCount: number = 3,
  minutes: number = 60,
): Promise<boolean> => {
  const { Testimonial } = await import("../models/Testimonial");

  const timeThreshold = new Date(Date.now() - minutes * 60 * 1000);

  const count = await Testimonial.countDocuments({
    email: email.toLowerCase(),
    createdAt: { $gte: timeThreshold },
  });

  return count >= maxCount;
};
