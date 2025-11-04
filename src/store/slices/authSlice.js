import { createSlice } from '@reduxjs/toolkit';
// setayesh azizam in dadashemon state haro is local storage load mikoneeeee
const loadUserProfileFromLocalStorage = (userEmail) => {
  try {
    const userProfilesJson = localStorage.getItem('userProfiles');
    if (userProfilesJson) {
      const userProfilesObject = JSON.parse(userProfilesJson);
      return userProfilesObject[userEmail] || null;
    }
    return null;
  } catch {
    return null;
  }
};

const saveUserProfileToLocalStorage = (userEmail, userProfileData) => {
  try {
    const userProfilesJson = localStorage.getItem('userProfiles');
    const userProfilesObject = userProfilesJson ? JSON.parse(userProfilesJson) : {};
    userProfilesObject[userEmail] = userProfileData;
    localStorage.setItem('userProfiles', JSON.stringify(userProfilesObject));
  } catch {
    // no error yaayyyayaayaayayyayayaya
  }
};

const loadAuthStateFromLocalStorage = () => {
  try {
    const authStateJson = localStorage.getItem('authState');
    if (authStateJson === null) {
      return {
        user: null,
        isAuthenticated: false,
        registrationData: {
          username: '',
          phone: '',
          email: '',
          password: '',
        },
      };
    }
    return JSON.parse(authStateJson);
  } catch {
    return {
      user: null,
      isAuthenticated: false,
      registrationData: {
        username: '',
        phone: '',
        email: '',
        password: '',
      },
    };
  }
};

const initialState = loadAuthStateFromLocalStorage();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setRegistrationData: (state, action) => {
      state.registrationData = { ...state.registrationData, ...action.payload };
      localStorage.setItem('authState', JSON.stringify(state));
    },
    login: (state, action) => {
      const { email, password } = action.payload;
      if (
        state.registrationData.email === email &&
        state.registrationData.password === password
      ) {
        state.isAuthenticated = true;
        const savedUserProfileData = loadUserProfileFromLocalStorage(email);
        state.user = {
          username: state.registrationData.username,
          phone: state.registrationData.phone,
          email: state.registrationData.email,
          bio: savedUserProfileData?.bio || state.user?.bio || '',
          profilePic: savedUserProfileData?.profilePic || state.user?.profilePic || '',
        };
        localStorage.setItem('authState', JSON.stringify(state));
      }
    },
    updateProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        if (state.user.email) {
          saveUserProfileToLocalStorage(state.user.email, {
            bio: state.user.bio,
            profilePic: state.user.profilePic,
          });
        }
        localStorage.setItem('authState', JSON.stringify(state));
      }
    },
    logout: (state) => {
      if (state.user && state.user.email) {
        saveUserProfileToLocalStorage(state.user.email, {
          bio: state.user.bio,
          profilePic: state.user.profilePic,
        });
      }
      state.isAuthenticated = false;
      state.user = null;
      localStorage.setItem('authState', JSON.stringify(state));
    },
  },
});

export const { setRegistrationData, login, updateProfile, logout } =
  authSlice.actions;
export default authSlice.reducer;

