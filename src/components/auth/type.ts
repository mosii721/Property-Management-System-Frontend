

export interface LoginType {
    email:string;
    password:string;
}

export interface LoginResponse {
  isVerified: boolean;

  data: {
    accessToken: string;
    refreshToken: string;
  };

  user: {
    id: string;
    email: string;
  };
}

