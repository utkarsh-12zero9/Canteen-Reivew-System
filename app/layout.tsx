import type { Metadata } from "next";
import "./globals.css";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/authOptions";
import SessionProvider from "@/components/shared/SessionProvider";
import ToastProvider from "@/components/shared/ToastProvider";

export const metadata: Metadata = {
    title: "Campus Canteens Review Platform",
    description: "Review and discover campus canteens and cafes",
    icons: {
        icon: '/logo.png',
    },
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await getServerSession(authOptions);

    return (
        <html lang="en">
            <body>
                <SessionProvider session={session}>
                    <ToastProvider />
                    {children}
                </SessionProvider>
            </body>
        </html>
    );
}
