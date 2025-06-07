"use client"
import { supabase } from '@/services/supabaseClient'
import React, { useContext, useEffect, useState } from 'react'
import { userDetailContext } from '@/context/userDetailContext'

export const Provider = ({ children }) => {
    const [User, setUser] = useState()
    const DEBUG = process.env.NEXT_PUBLIC_DEBUG || 'false'

    useEffect(() => {
        if (DEBUG === 'true' && User) {
            console.log("Updated User state:", User)
        }
    }, [User, DEBUG])

    useEffect(() => {
        CreateNewUser()
    }, [])

    const CreateNewUser = async () => {
        try {
            const { data } = await supabase.auth.getUser()
            const authUser = data.user

            if (!authUser) {
                console.log("No authenticated user found")
                return
            }

            if (DEBUG === 'true') {
                console.log("Current auth user:", authUser)
            }

            const { data: Users, error: selectError } = await supabase
                .from('Users')
                .select('*')  // Select all fields
                .eq('Email', authUser.email)

            if (selectError) {
                console.error("Error checking user:", selectError)
                return
            }

            // If user exists in database
            if (Users && Users.length > 0) {
                if (DEBUG === 'true') {
                    console.log("Found existing user:", Users[0])
                }
                setUser({
                    id: authUser.id,
                    email: authUser.email,
                    metadata: authUser.user_metadata,
                    name: Users[0].Name,
                    picture: Users[0].Picture,
                    dbUser: Users[0]
                })
                return
            }

            const { data: insertData, error: insertError } = await supabase
                .from('Users')
                .insert([
                    {
                        Email: authUser.email,
                        Name: authUser.user_metadata?.name || authUser.email,
                        Picture: authUser.user_metadata?.picture || '',
                    },
                ])
                .select('*') 

            if (insertError) {
                console.error("Error creating user:", insertError)
                return
            }

            if (DEBUG === 'true') {
                console.log("Created new user:", insertData)
            }

            setUser({
                id: authUser.id,
                email: authUser.email,
                metadata: authUser.user_metadata,
                name: insertData[0].Name,
                picture: insertData[0].Picture,
                dbUser: insertData[0]
            })

        } catch (error) {
            console.error("Error handling user:", error)
        }
    }

    return (
        <userDetailContext.Provider value={{ User, setUser }}>
            <div>
                {children}
            </div>
        </userDetailContext.Provider>
    )
}

export const useUser=()=>{
    const context = useContext(userDetailContext)
    return context
}