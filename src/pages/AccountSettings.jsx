import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect, useRef } from "react";
import authService from "../appwrite/auth";
import service from "../appwrite/config";
import SettingsSection from "../components/AccountSettings/SettingsSection";
import TextField from "../components/AccountSettings/TextField";
import PasswordField from "../components/AccountSettings/PasswordField";
import UpdateButton from "../components/AccountSettings/UpdateButton";
import { updateUserData } from "../store/authSlice";
import { Toaster, toast } from "sonner";

export default function AccountSettings() {
    const theme = useSelector((state) => state.theme?.theme);
    const name = useSelector((state) => state.auth?.userData?.name);
    const userId = useSelector((state) => state.auth?.userData?.$id);
    const dispatch = useDispatch();

    const [userName, setUserName] = useState("");
    const hydrated = useRef(false);

    const [userOldPassword, setUserOldPassword] = useState("");
    const [userNewPassword, setUserNewPassword] = useState("");
    const [userNewEmail, setUserNewEmail] = useState("");
    const [userPassword, setUserPassword] = useState("");
    const [userPassword2, setUserPassword2] = useState("");
    const [userPhoneNumber, setUserPhoneNumber] = useState("");

    const [loadingEmail, setLoadingEmail] = useState(false);
    const [loadingName, setLoadingName] = useState(false);
    const [loadingPassword, setLoadingPassword] = useState(false);
    const [loadingPhone, setLoadingPhone] = useState(false);

    // Sync once Redux hydrates the real name
    useEffect(() => {
        if (name && !hydrated.current) {
            hydrated.current = true; // block future runs
            setUserName(name);
        }
    }, [name]);

    return (
        <article className="mx-auto mt-22 mb-0 sm:mb-20 max-w-4xl w-full p-4 flex flex-col gap-10">
            <p className="text-[26px] font-semibold px-6 text-gray-900 dark:text-gray-100 duration-1000">Account Settings</p>

            {/* update user email */}
            <SettingsSection
                title="Update Email"
                description="Update currently logged in user account email address.">
                <TextField
                    label="New Email"
                    type="email"
                    autoComplete="email"
                    placeholder="enter new email"
                    value={userNewEmail}
                    onChange={setUserNewEmail}
                />
                <PasswordField
                    label="Current Password"
                    value={userPassword}
                    onChange={setUserPassword}
                    autoCompleteName="current-password"
                />
                <UpdateButton
                    disabled={userNewEmail.length === 0 || userPassword.length < 8 || loadingEmail}
                    onClick={async () => {
                        const toastId = toast("Sonner");
                        if (loadingEmail) return;
                        setLoadingEmail(true);
                        toast.loading("Updating user email", { id: toastId });
                        try {
                            await authService.updateUserEmail(userNewEmail, userPassword);
                            toast.success("Email Updated Successfully!");
                        } catch (e) {
                            toast.error("Email Couldn't Updated");
                            console.error(e);
                        } finally {
                            setLoadingEmail(false);
                            toast.dismiss(toastId);
                        }
                    }}>
                    {loadingEmail ? "Updating..." : "Update"}
                </UpdateButton>
            </SettingsSection>

            {/* update user name */}
            <SettingsSection
                title="Update Name"
                description="Update currently logged in user account name.">
                <TextField
                    label="Name"
                    required={false}
                    value={userName}
                    onChange={setUserName}
                />
                <UpdateButton
                    disabled={userName.length === 0 || userName === name || loadingName}
                    onClick={async () => {
                        const toastId = toast("Sonner");
                        if (loadingName) return;
                        setLoadingName(true);
                        toast.loading("Updating user name", { id: toastId });
                        try {
                            const someName = await authService.updateName(userName);
                            if (someName?.name === userName) {
                                const rowData = await service.getUserRowID(userId);
                                const rowId = rowData?.rows[0]?.$id;
                                await service.updateUserName(rowId, userName);
                                localStorage.removeItem("userIdAndUserName");
                                // todo: optimize 2 lines of code below
                                const updatedData = await authService.getCurrentUser();
                                dispatch(updateUserData(updatedData));
                                toast.success("User Name Updated Successfully!");
                                // window.location.reload();
                            }
                        } catch (e) {
                            toast.error("User Name Couldn't Updated");
                            console.error(e);
                        } finally {
                            setLoadingName(false);
                            toast.dismiss(toastId);
                        }
                    }}>
                    {loadingName ? "Updating..." : "Update"}
                </UpdateButton>
            </SettingsSection>

            {/* update user password */}
            <SettingsSection
                title="Update Password"
                description="Update currently logged in user password.">
                <PasswordField
                    label="Current Password"
                    value={userOldPassword}
                    onChange={setUserOldPassword}
                    autoCompleteName="current-password"
                />
                <PasswordField
                    label="New Password"
                    value={userNewPassword}
                    onChange={setUserNewPassword}
                    autoCompleteName="new-password"
                />
                <UpdateButton
                    disabled={userOldPassword.length < 8 || userNewPassword.length < 8 || loadingPassword}
                    onClick={async () => {
                        const toastId = toast("Sonner");
                        if (loadingPassword) return;
                        setLoadingPassword(true);
                        toast.loading("Updating password", { id: toastId });
                        try {
                            await authService.updateUserPassword(userNewPassword, userOldPassword);
                            toast.success("Password Updated Successfully!");
                        } catch (e) {
                            toast.error("Password Couldn't Updated");
                            console.error(e);
                        } finally {
                            setLoadingPassword(false);
                            toast.dismiss(toastId);
                        }
                    }}>
                    {loadingPassword ? "Updating..." : "Update"}
                </UpdateButton>
            </SettingsSection>

            {/* update user phone number */}
            <SettingsSection
                title="Update Phone"
                description="Update the currently logged in user's phone number.">
                <TextField
                    label="New Phone Number"
                    type="tel"
                    autoComplete="tel"
                    placeholder="enter in format '+918265783948'"
                    value={userPhoneNumber}
                    onChange={setUserPhoneNumber}
                />
                <PasswordField
                    label="Current Password"
                    value={userPassword2}
                    onChange={setUserPassword2}
                    autoCompleteName="current-password"
                />
                <UpdateButton
                    disabled={userPhoneNumber.length < 10 || userPassword2.length < 8 || loadingPhone}
                    onClick={async () => {
                        const toastId = toast("Sonner");
                        if (loadingPhone) return;
                        setLoadingPhone(true);
                        toast.loading("Updating phone number", { id: toastId });
                        try {
                            await authService.updateUserPhoneNumber(userPhoneNumber, userPassword2);
                            toast.success("Phone Number Updated Successfully!");
                        } catch (e) {
                            toast.error("Phone Number Couldn't Updated");
                            console.error(e);
                        } finally {
                            setLoadingPhone(false);
                            toast.dismiss(toastId);
                        }
                    }}>
                    {loadingPhone ? "Updating..." : "Update"}
                </UpdateButton>
            </SettingsSection>
            {/* <button
                className="border cursor-pointer w-fit bg-black text-white"
                onClick={() => {
                    toast.success("Successfully toasted!");
                }}>
                Check toaster
            </button> */}
            <Toaster
                expand={false}
                theme={theme === "light" ? "dark" : "light"}
                closeButton={true}
                duration={4000}
                position="top-center"
                toastOptions={{
                    className: "",
                }}
            />
        </article>
    );
}
