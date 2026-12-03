import { useUser } from "@clerk/expo";
import { useEffect, useState } from "react";
import { useUserStore } from "../store/userStore";
import { useSupabase } from "./useSupabase";

export const useUserSync = () => {
    const { user } = useUser();
    const setIsAdmin = useUserStore((state) => state.setIsAdmin);
    const authSupaBase = useSupabase();
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        let cancelled = false;
        let retryTimer: ReturnType<typeof setTimeout> | undefined;

        // Clear any previous account's admin role on logout or account switch
        setIsAdmin(false);

        if (!user) {
            return;
        }

        const syncUser = async () => {
            const { data, error: lookupError } = await authSupaBase
                .from("users")
                .select("clerk_id, is_admin")
                .eq("clerk_id", user.id)
                .maybeSingle();

            if (cancelled) return;

            // If the lookup itself failed, do not attempt an insert; retry instead
            if (lookupError) {
                console.error("Failed to fetch user role:", lookupError.message);
                retryTimer = setTimeout(() => {
                    if (!cancelled) setRetryCount((c) => c + 1);
                }, 3000);
                return;
            }

            // User row exists: apply stored role
            if (data) {
                setIsAdmin(data.is_admin ?? false);
                return;
            }

            // Confirmed absent: insert new user record
            const { data: newuser, error: insertError } = await authSupaBase
                .from("users")
                .insert({
                    clerk_id: user.id,
                    email: user.emailAddresses?.[0]?.emailAddress ?? "",
                    first_name: user.firstName,
                    last_name: user.lastName,
                    avatar_url: user.imageUrl,
                })
                .select("is_admin")
                .single();

            if (cancelled) return;

            if (insertError) {
                console.error("Failed to create user record:", insertError.message);
                retryTimer = setTimeout(() => {
                    if (!cancelled) setRetryCount((c) => c + 1);
                }, 3000);
                return;
            }

            setIsAdmin(newuser?.is_admin ?? false);
        };

        syncUser();

        return () => {
            cancelled = true;
            if (retryTimer) clearTimeout(retryTimer);
        };
    }, [user?.id, retryCount, authSupaBase, setIsAdmin]);
};