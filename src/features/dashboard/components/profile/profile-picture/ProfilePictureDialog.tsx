"use client"

import React, { useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogClose
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { getInitials } from "@/lib/utils"
import { useAuthStore } from "@/stores/auth-store"
import { Progress } from "@/components/ui/progress"
import {
  PROFILE_PICTURE_ALLOWED_FILE_TYPES,
  PROFILE_PICTURE_MAX_FILE_SIZE
} from "@/lib/config"

interface ProfilePictureDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const ProfilePictureDialog: React.FC<ProfilePictureDialogProps> = ({
  open,
  onOpenChange
}) => {
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const [preview, setPreview] = React.useState<string | null>(
    user?.profilePic ?? null
  )
  const [file, setFile] = React.useState<File | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [progress, setProgress] = React.useState(0)
  const [error, setError] = React.useState<string | null>(null)

  const initials = getInitials(user?.name)
  const selectFile = () => fileInputRef.current?.click()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    const selected = e.target.files?.[0]
    if (!selected) return

    if (selected.size > PROFILE_PICTURE_MAX_FILE_SIZE) {
      setError("File size exceeds 5MB limit.")
      return
    }

    const allowed = PROFILE_PICTURE_ALLOWED_FILE_TYPES
    if (!allowed.includes(selected.type)) {
      setError("Only PNG, JPG, or WEBP images are allowed.")
      return
    }

    setPreview(URL.createObjectURL(selected))
    setFile(selected)
  }

  const simulateUpload = () => {
    if (!file) return

    setLoading(true)
    setProgress(0)
    setError(null)

    // Fake Simulation of Upload Progress
    let p = 0
    const interval = setInterval(() => {
      p += 10
      setProgress(p)

      if (p >= 100) {
        clearInterval(interval)

        setTimeout(() => {
          if (user) {
            setUser({
              ...user,
              profilePic: URL.createObjectURL(file)
            })
          }

          onOpenChange(false)
          setLoading(false)
        }, 300)
      }
    }, 120)
  }

  useEffect(() => {
    if (!open) {
      setPreview(user?.profilePic ?? null)
      setFile(null)
      setError(null)
      setLoading(false)
      setProgress(0)
    }
  }, [open, user?.profilePic])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Upload Profile Picture</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-4 py-4">
          <Avatar className="h-28 w-28">
            {preview ? (
              <AvatarImage src={preview} alt="Preview" />
            ) : (
              <AvatarFallback>{initials}</AvatarFallback>
            )}
          </Avatar>

          <input
            ref={fileInputRef}
            type="file"
            hidden
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
          />

          <Button variant="outline" onClick={selectFile} disabled={loading}>
            Choose Image
          </Button>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          {loading && (
            <div className="w-full">
              <Progress value={progress} className="h-2" />
              <p className="mt-1 text-center text-muted-foreground text-xs">
                Uploading… {progress}%
              </p>
            </div>
          )}

          <p class-name="text-muted-foreground text-xs">
            Max 5MB. Recommended 400×400px
          </p>
        </div>

        <DialogFooter className="flex justify-between">
          <DialogClose asChild>
            <Button variant="secondary" disabled={loading}>
              Cancel
            </Button>
          </DialogClose>

          <Button onClick={simulateUpload} disabled={!file || loading}>
            {loading ? "Uploading…" : "Upload"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ProfilePictureDialog
