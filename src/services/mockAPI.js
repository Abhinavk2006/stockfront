// client/src/services/mockAPI.js
export const mockAuthAPI = {
    login: (credentials) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (credentials.username === "demo" && credentials.password === "demo123") {
                    resolve({
                        data: {
                            token: "mock-jwt-token-12345",
                            user: {
                                id: 1,
                                username: "demo",
                                email: "demo@trademaster.com",
                                virtualBalance: 10000,
                                level: "Beginner",
                                createdAt: new Date().toISOString()
                            }
                        }
                    });
                } else {
                    reject({
                        response: {
                            data: { error: "Invalid credentials" },
                            status: 401
                        }
                    });
                }
            }, 1000);
        });
    }
};