import 'next-auth';

declare module 'next-auth' {
    interface Session {
        user: {
            id: string;
            email: string;
            name: string;
            image?: string;
            role: 'student' | 'canteen' | 'admin';
            collegeId: string;
            collegeName: string;
            isApproved: boolean;
        };
    }

    interface User {
        id: string;
        email: string;
        name: string;
        image?: string;
        role: 'student' | 'canteen' | 'admin';
        collegeId: string;
        collegeName: string;
        isApproved: boolean;
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        id: string;
        role: 'student' | 'canteen' | 'admin';
        collegeId: string;
        isApproved: boolean;
    }
}
