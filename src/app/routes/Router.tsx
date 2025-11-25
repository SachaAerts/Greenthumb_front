import { createBrowserRouter  } from "react-router-dom"
import Layout from "../../shared/components/layout/Layout.tsx";
import ErrorPage from "../../pages/ErrorPage.tsx";
import RegisterPage from "../../pages/RegisterPage/RegisterPage.tsx";
import HomePage from "@/pages/homePage/HomePage.tsx";
import LoginPage from "@/pages/LoginPage/LoginPage.tsx";
import AccountDebugPage from "@/pages/AccountDebugPage.tsx";
import {accountLoader} from "@/app/routes/accountLoader.ts";
import VerifyEmailPage from "@/pages/VerifyEmailPage/VerifyEmailPage.tsx";
import LegalNoticePage from "@/pages/LegalPages/LegalNoticePage.tsx";
import PrivacyPolicyPage from "@/pages/LegalPages/PrivacyPolicyPage.tsx";
import TermsOfUsePage from "@/pages/LegalPages/TermsOfUsePage.tsx";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage/ForgotPasswordPage.tsx";
import VerifyCodePage from "@/pages/ForgotPasswordPage/VerifyCodePage.tsx";
import ResetPasswordPage from "@/pages/ForgotPasswordPage/ResetPasswordPage.tsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: '/dashboard',
                //element: <DashboardPage/>
            },
            {
                path: '/community',
                //element: <CommunautePage/>
            },
            {
                path: '/ressources',
                //element: <RessourcesPage/>
            },
            {
                path: '/profil',
                //element: <ProfilPage/>
            },
            {
                path: '/account',
                loader: accountLoader,
                element: <AccountDebugPage />
            },
            {
                path: "/mentions-legales",
                element: <LegalNoticePage />
            },
            {
                path: "/rgpd",
                element: <PrivacyPolicyPage />
            },
            {
                path: "/cgu",
                element: <TermsOfUsePage />
            },
            {
                path: "/mdp-oubli",
                element: <ForgotPasswordPage />
            },
            {
                path: "/code-verif",
                element: <VerifyCodePage />
            },
            {
                path: "/reinitialisation-mdp",
                element: <ResetPasswordPage />
            },
        ],
    },
    {
        path: "/inscription",
        element: <RegisterPage />,
    },
    {
        path: "/connexion",
        element: <LoginPage />
    },
    {
        path: "/verify-email",
        element: <VerifyEmailPage />
    },
]);

export default router