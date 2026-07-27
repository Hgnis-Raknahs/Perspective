import { Client, Account, ID } from "appwrite";
import conf from "../conf/conf";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client.setProject(conf.appwriteProjectId).setEndpoint(conf.appwriteUrl);
        this.account = new Account(this.client);
    }

    // sign in process
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create({
                userId: ID.unique(),
                email,
                password,
                name,
            });
            if (userAccount) {
                // call another method
                return this.login({ email, password });
            } else {
                return userAccount;
            }
        } catch (error) {
            console.error(error);
        }
    }

    // login process
    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession({
                email,
                password,
            });
        } catch (error) {
            console.error(error);
        }
    }

    // get current user data
    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite :: getCurentUser :: error", error);
        }
        return null;
    }

    // logout process to end current session
    async logOut(sessionId) {
        try {
            await this.account.deleteSession({
                sessionId,
            });
        } catch (error) {
            console.log("Appwrite service :: logoutCurrent :: error", error);
        }
    }

    // logout process to end all sessions
    async logOutAll() {
        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite service :: logout :: error", error);
        }
    }

    // password recovery
    async passwordRecovery(email, url) {
        try {
            return await this.account.createRecovery({
                email,
                url,
            });
        } catch (error) {
            console.log("Appwrite service :: passwordRecovery :: error", error);
        }
    }

    // update user email
    async updateUserEmail(email, password) {
        try {
            return await this.account.updateEmail({ email, password });
        } catch (error) {
            console.log("Appwrite service :: updateUserEmail :: error", error);
        }
    }

    // update user name in account
    async updateName(name) {
        try {
            return await this.account.updateName({ name });
        } catch (error) {
            console.log("Appwrite service :: updateName :: error", error);
        }
    }

    // update acoount password
    async updateUserPassword(password, oldPassword) {
        try {
            return await this.account.updatePassword({ password, oldPassword });
        } catch (error) {
            console.log("Appwrite service :: updatePassword :: error", error);
        }
    }

    // update user phone number
    async updateUserPhoneNumber({ phone, password }) {
        try {
            return await this.account.updatePhone({ phone, password });
        } catch (error) {
            console.log("Appwrite service :: updatePhone :: error", error);
        }
    }
}

const authService = new AuthService();

export default authService;
