import { Client, ID, TablesDB, Query, Storage } from "appwrite";
import conf from "../conf/conf";

export class Service {
    client = new Client();
    tablesDB;
    bucket;

    constructor() {
        this.client
            .setProject(conf.appwriteProjectId)
            .setEndpoint(conf.appwriteUrl);
        this.tablesDB = new TablesDB(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({ title, slug, content, featuredImage, status, userId }) {
        try {
            return await this.tablesDB.createRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: ID.unique(),
                slug,
                data: {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                },
            });
        } catch (error) {
            console.log("Appwrite service :: createPost :: error", error);
        }
    }

    async createUserInfo({ userId, userName, userEmail }) {
        try {
            return await this.tablesDB.createRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId2,
                rowId: ID.unique(),
                data: {
                    userId,
                    userName,
                    userEmail,
                },
            });
        } catch (error) {
            console.log("Appwrite service :: createUserInfo :: error", error);
        }
    }

    async updatePost(slug, { title, content, featuredImage, status }) {
        try {
            return await this.tablesDB.updateRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: slug,
                data: {
                    title,
                    content,
                    featuredImage,
                    status,
                },
            });
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);
        }
    }

    async deletePost(slug) {
        try {
            await this.tablesDB.deleteRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: slug,
            });
            return true;
        } catch (error) {
            console.log("Appwrite service :: deletePost :: error", error);
            return false;
        }
    }

    async getPost(slug) {
        try {
            return await this.tablesDB.getRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: slug,
            });
        } catch (error) {
            console.log("Appwrite service :: getPost :: error", error);
            return false;
        }
    }

    // fetch all posts having status active, sorted in descending order by column $createdId and limit of total posts is less or equal to 12.
    async getPosts(cursor = null) {
        try {
            const queries = [
                Query.equal("status", "active"),
                Query.orderDesc("$createdAt"),
                Query.limit(12),
            ];

            if (cursor) {
                queries.push(Query.cursorAfter(cursor));
            }

            return await this.tablesDB.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                queries,
                total: false, // Skip computing total count
            });
        } catch (error) {
            console.log("Appwrite service :: getPosts :: error", error);
            return false;
        }
    }

    // get individual user data from table users
    async getUsersData() {
        try {
            return await this.tablesDB.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId2,
                queries: [
                    Query.select([
                        "userId, userName, userEmail, userPhoneNumber",
                    ]),
                ],
            });
        } catch (error) {
            console.log("Appwrite service :: getUsersData :: error", error);
            return false;
        }
    }

    // get individual user name from table users
    async getUserName(userId) {
        try {
            return await this.tablesDB.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId2,
                queries: [
                    Query.equal("userId", userId),
                    Query.select(["userName"]),
                ],
            });
        } catch (error) {
            console.log("Appwrite service :: getUserName :: error", error);
            return false;
        }
    }

    async getUserRowID(userId) {
        try {
            return await this.tablesDB.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId2,
                queries: [Query.equal("userId", userId), Query.select(["$id"])],
            });
        } catch (error) {
            console.log("Appwrite service :: getUserRowID :: error", error);
            return false;
        }
    }

    async updateUserName(rowId, userName) {
        try {
            return await this.tablesDB.updateRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId2,
                rowId,
                data: {
                    userName: userName,
                },
            });
        } catch (error) {
            console.log("Appwrite service :: updateUserName :: error", error);
            return false;
        }
    }

    async getMyPosts(userId, cursor = null) {
        try {
            const queries = [
                Query.equal("userId", userId),
                Query.orderDesc("$createdAt"),
                Query.limit(12),
            ];

            if (cursor) {
                queries.push(Query.cursorAfter(cursor));
            }

            return await this.tablesDB.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                queries,
            });
        } catch (error) {
            console.log("Appwrite service :: getMyPosts :: error", error);
            return false;
        }
    }

    // file upload service
    async uploadFile(file) {
        try {
            return await this.bucket.createFile({
                bucketId: conf.appwriteBucketId,
                fileId: ID.unique(),
                file,
            });
        } catch (error) {
            console.log("Appwrite service :: uploadFile :: error", error);
            return false;
        }
    }

    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile({
                bucketId: conf.appwriteBucketId,
                fileId,
            });
            return true;
        } catch (error) {
            console.log("Appwrite service :: deleteFile :: error", error);
            return false;
        }
    }

    // paid feature hence no use here
    getFilePreview(fileId) {
        return this.bucket.getFilePreview({
            bucketId: conf.appwriteBucketId,
            fileId,
        });
    }

    getFileView(fileId) {
        return this.bucket.getFileView({
            bucketId: conf.appwriteBucketId,
            fileId,
        });
    }
}

const service = new Service();

export default service;
