import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { RootLayout } from "@/layouts/RootLayout";
import { Loading } from "@/components/Loading";
import { LANDING_ROUTES } from "@/constants/routes";

const HomePage = lazy(() => import("@/pages/HomePage").then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import("@/pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const PlatformPage = lazy(() =>
  import("@/pages/PlatformPage").then((m) => ({ default: m.PlatformPage })),
);
const DiagnosticsPage = lazy(() =>
  import("@/pages/DiagnosticsPage").then((m) => ({ default: m.DiagnosticsPage })),
);
const PackagesPage = lazy(() =>
  import("@/pages/PackagesPage").then((m) => ({ default: m.PackagesPage })),
);
const PartnerLabsPage = lazy(() =>
  import("@/pages/PartnerLabsPage").then((m) => ({ default: m.PartnerLabsPage })),
);
const PricingPage = lazy(() =>
  import("@/pages/PricingPage").then((m) => ({ default: m.PricingPage })),
);
const SecurityPage = lazy(() =>
  import("@/pages/SecurityPage").then((m) => ({ default: m.SecurityPage })),
);
const ResourcesPage = lazy(() =>
  import("@/pages/ResourcesPage").then((m) => ({ default: m.ResourcesPage })),
);
const ContactPage = lazy(() =>
  import("@/pages/ContactPage").then((m) => ({ default: m.ContactPage })),
);
const HowItWorksPage = lazy(() =>
  import("@/pages/HowItWorksPage").then((m) => ({ default: m.HowItWorksPage })),
);
const HealthPassportPage = lazy(() =>
  import("@/pages/HealthPassportPage").then((m) => ({ default: m.HealthPassportPage })),
);
const FaqPage = lazy(() => import("@/pages/FaqPage").then((m) => ({ default: m.FaqPage })));
const PrivacyPolicyPage = lazy(() =>
  import("@/pages/legal/PrivacyPolicyPage").then((m) => ({ default: m.PrivacyPolicyPage })),
);
const TermsPage = lazy(() =>
  import("@/pages/legal/TermsPage").then((m) => ({ default: m.TermsPage })),
);

const LoginPage = lazy(() =>
  import("@/pages/auth/LoginPage").then((m) => ({ default: m.LoginPage })),
);
const RegisterPage = lazy(() =>
  import("@/pages/auth/RegisterPage").then((m) => ({ default: m.RegisterPage })),
);
const ForgotPasswordPage = lazy(() =>
  import("@/pages/auth/ForgotPasswordPage").then((m) => ({ default: m.ForgotPasswordPage })),
);
const ResetPasswordPage = lazy(() =>
  import("@/pages/auth/ResetPasswordPage").then((m) => ({ default: m.ResetPasswordPage })),
);
const OtpVerificationPage = lazy(() =>
  import("@/pages/auth/OtpVerificationPage").then((m) => ({ default: m.OtpVerificationPage })),
);

const NotFoundPage = lazy(() =>
  import("@/pages/error/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);

export function AppRoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path={LANDING_ROUTES.home} element={<HomePage />} />
          <Route path={LANDING_ROUTES.about} element={<AboutPage />} />
          <Route path={LANDING_ROUTES.platform} element={<PlatformPage />} />
          <Route path={LANDING_ROUTES.howItWorks} element={<HowItWorksPage />} />
          <Route path={LANDING_ROUTES.diagnostics} element={<DiagnosticsPage />} />
          <Route path={LANDING_ROUTES.packages} element={<PackagesPage />} />
          <Route path={LANDING_ROUTES.healthPassport} element={<HealthPassportPage />} />
          <Route path={LANDING_ROUTES.partnerLabs} element={<PartnerLabsPage />} />
          <Route path={LANDING_ROUTES.pricing} element={<PricingPage />} />
          <Route path={LANDING_ROUTES.security} element={<SecurityPage />} />
          <Route path={LANDING_ROUTES.resources} element={<ResourcesPage />} />
          <Route path={LANDING_ROUTES.faq} element={<FaqPage />} />
          <Route path={LANDING_ROUTES.contact} element={<ContactPage />} />
          <Route path={LANDING_ROUTES.privacy} element={<PrivacyPolicyPage />} />
          <Route path={LANDING_ROUTES.terms} element={<TermsPage />} />

          <Route path={LANDING_ROUTES.login} element={<LoginPage />} />
          <Route path={LANDING_ROUTES.register} element={<RegisterPage />} />
          <Route path={LANDING_ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
          <Route path={LANDING_ROUTES.resetPassword} element={<ResetPasswordPage />} />
          <Route path={LANDING_ROUTES.otpVerification} element={<OtpVerificationPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
