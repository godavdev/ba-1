"use client"

import { useState } from "react"
import { authClient } from "../lib/auth-client"

export const SignUpForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  })

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(formData)
    authClient.signUp.email({
      ...formData,
    })
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-4"
    >
      <input
        type="text"
        name="name"
        placeholder="Name"
        className="border border-gray-300 rounded px-4 py-2"
        required
        onChange={onChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        className="border border-gray-300 rounded px-4 py-2"
        required
        onChange={onChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        className="border border-gray-300 rounded px-4 py-2"
        required
        onChange={onChange}
      />
      <button
        type="submit"
        className="bg-blue-500 text-white rounded px-4 py-2 hover:bg-blue-600 transition"
      >
        Sign Up
      </button>
    </form>
  )
}
