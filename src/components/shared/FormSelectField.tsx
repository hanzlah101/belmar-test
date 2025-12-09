"use client"

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"
import type { Control, FieldValues, Path } from "react-hook-form"

interface Option {
  label: string
  value: string
}

interface FormSelectFieldProps<T extends FieldValues> {
  name: Path<T>
  id: string
  label: string
  control: Control<T>
  placeholder?: string
  options: Option[]
  icon?: ReactNode
  error?: boolean
  disabled?: boolean
}

const FormSelectField = <T extends FieldValues>({
  name,
  id,
  label,
  control,
  placeholder = "Select an option",
  options,
  error = false,
  disabled = false
}: FormSelectFieldProps<T>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className="!min-w-full !items-start mt-[0.23rem] flex w-full flex-col gap-2.5">
        <FormLabel htmlFor={id}>
          <span>{label}</span>
        </FormLabel>

        <Select
          onValueChange={field.onChange}
          defaultValue={field.value}
          disabled={disabled}
        >
          <FormControl
            className={cn(
              "!w-full",
              error ? "border-red-600" : "border-gray-200"
            )}
          >
            <SelectTrigger className="py-[1.1rem]">
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
          </FormControl>
          <SelectContent className="border-gray-200 bg-white">
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <FormMessage className="ml-2 text-red-600 text-xs" />
      </FormItem>
    )}
  />
)

export default FormSelectField
