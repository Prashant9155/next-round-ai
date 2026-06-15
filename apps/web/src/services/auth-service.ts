type LoginPayload = {
  email: string;
  password: string;
};

type LoginResponse = {
  user: {
    name: string;
    email: string;
  };

  token: string;
};

export const loginUser =
  async (
    payload: LoginPayload,
  ): Promise<LoginResponse> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            name: "Prashant Kumar",
            email: payload.email,
          },
          token: "mock-jwt-token",
        });
      }, 1200);
    });
  };