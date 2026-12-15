export interface Profile {
  name: string;
  email: string;
}

let failNextCall = false;

export function failNextProfile() {
  failNextCall = true;
}

export async function fetchProfile(): Promise<Profile> {
  if (failNextCall) {
    failNextCall = false;
    throw new Error('Profile service is down');
  }
  return { name: 'Nina', email: 'nina@example.com' };
}
