export const SAVE_PROPERTY_MODAL_COPY = {
  heading: "Login to Add Your favourite Property",
  subText: "Log in to save properties to your favourites and easily access them anytime.",
  otpHeading: "OTP Verification",
  otpSubText: "Enter the 4-digit verification code we sent to your email address to continue.",
  bannerAlt: "Browse unlimited properties",
  bannerSrc: "/assets/images/banner-images/saved-property-modal-banner-image.png",
} as const;

export const SAVE_PROPERTY_MESSAGES = {
  saved: "Property saved successfully.",
  unsaved: "Property removed from Shortlisted properties.",
  saveFailed: "Unable to save the property. Please try again.",
  unsaveFailed: "Unable to remove the property. Please try again.",
  otpSent: "OTP sent successfully.",
  otpSendFailed: "Unable to send OTP. Please try again.",
  otpVerifyFailed: "Unable to verify the OTP. Please try again.",
  registerFailed: "Unable to complete registration. Please try again.",
} as const;
