import { AuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db/mongoose';
import { User } from '@/models';

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'text' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error('Please enter email and password');
                }

                const email = credentials.email.toLowerCase();

                if (!email.endsWith('@kiet.edu')) {
                    throw new Error('Only @kiet.edu emails are allowed');
                }

                await connectDB();

                // Find user and include password field
                const user = await User.findOne({ email }).select('+password').populate('collegeId');

                if (!user) {
                    throw new Error('No user found with this email');
                }

                if (!user.password) {
                    throw new Error('Please sign in with the method you used to sign up');
                }

                const isPasswordMatch = await bcrypt.compare(credentials.password, user.password);

                if (!isPasswordMatch) {
                    throw new Error('Invalid password');
                }

                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    image: user.image,
                    collegeId: user.collegeId?._id.toString(),
                    collegeName: user.collegeId?.name,
                    isApproved: user.isApproved,
                };
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user, trigger, session }) {
            if (user) {
                token.id = user.id;
                token.role = (user as any).role;
                token.collegeId = (user as any).collegeId;
                token.collegeName = (user as any).collegeName;
                token.isApproved = (user as any).isApproved;
            }

            // Update token if session update is triggered
            if (trigger === "update" && session) {
                token = { ...token, ...session.user };
            }

            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role as 'student' | 'canteen' | 'admin';
                session.user.collegeId = token.collegeId as string;
                session.user.collegeName = token.collegeName as string;
                session.user.isApproved = token.isApproved as boolean;
            }
            return session;
        },
    },
    pages: {
        signIn: '/auth/signin',
        error: '/auth/signin', // Redirect to signin page on error to show it there
    },
    session: {
        strategy: 'jwt',
    },
    secret: process.env.NEXTAUTH_SECRET,
};
