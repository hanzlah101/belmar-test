import ChangePassword from "../../components/profile/ChangePassword"
import ContactCard from "../../components/profile/contact-information"
import PersonalInformation from "../../components/profile/Personallnformation"
import ProfilePicture from "../../components/profile/profile-picture"

const Profile = () => (
  <div className="space-y-6">
    <ProfilePicture />
    <PersonalInformation />
    <ContactCard />
    <ChangePassword />
  </div>
)

export default Profile
