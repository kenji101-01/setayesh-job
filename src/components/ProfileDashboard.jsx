import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { updateProfile, logout } from "../store/slices/authSlice";
import "../styles.css";

const validationSchema = Yup.object({
  bio: Yup.string().max(500, "Bio must be less than 500 characters"),
});

const ProfileDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [profilePictureUrl, setProfilePictureUrl] = useState(
    user?.profilePic || ""
  );

  useEffect(() => {
    if (user?.profilePic) {
      setProfilePictureUrl(user.profilePic);
    }
  }, [user?.profilePic]);

  const handleLogoutButtonClick = () => {
    dispatch(logout());
  };

  const handleProfilePictureFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      const fileReader = new FileReader();
      fileReader.onloadend = () => {
        const imageDataUrl = fileReader.result;
        setProfilePictureUrl(imageDataUrl);
        dispatch(updateProfile({ profilePic: imageDataUrl }));
      };
      fileReader.readAsDataURL(selectedFile);
    }
  };

  const handleBioFormSubmit = (formValues) => {
    dispatch(updateProfile({ bio: formValues.bio }));
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <h1 className="profile-title">Profile Dashboard</h1>
          <button onClick={handleLogoutButtonClick} className="btn btn-logout">
            Logout
          </button>
        </div>

        <div>
          <div className="profile-section">
            <h2 className="profile-section-title">Profile Picture</h2>
            <div className="profile-pic-container">
              {profilePictureUrl ? (
                <img
                  src={profilePictureUrl}
                  alt="Profile"
                  className="profile-pic"
                />
              ) : (
                <div className="profile-pic-placeholder">
                  <span>{user?.username?.charAt(0).toUpperCase() || "U"}</span>
                </div>
              )}
              <div>
                <label className="profile-upload-label">
                  Upload Profile Picture
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePictureFileChange}
                  className="file-input"
                />
              </div>
            </div>
          </div>

          <div className="profile-section">
            <h2 className="profile-section-title">User Information</h2>
            <div className="user-info">
              <p>
                <span className="user-info-label">Username:</span>{" "}
                {user?.username}
              </p>
              <p>
                <span className="user-info-label">Email:</span> {user?.email}
              </p>
              <p>
                <span className="user-info-label">Phone:</span> {user?.phone}
              </p>
            </div>
          </div>

          <div className="profile-section">
            <h2 className="profile-section-title">Bio</h2>
            <Formik
              initialValues={{
                bio: user?.bio || "",
              }}
              validationSchema={validationSchema}
              onSubmit={handleBioFormSubmit}
            >
              {({ isSubmitting }) => (
                <Form>
                  <div className="form-group">
                    <Field
                      as="textarea"
                      name="bio"
                      rows="4"
                      className="form-textarea"
                      placeholder="Tell us about yourself..."
                    />
                    <ErrorMessage
                      name="bio"
                      component="div"
                      className="error-message"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-save"
                  >
                    Save Bio
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDashboard;
