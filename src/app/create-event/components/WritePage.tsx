"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Category } from "@/types/category";
import axiosInstance from "@/lib/axios";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Controller, useForm, useFieldArray } from "react-hook-form";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { z } from "zod";
//import type { AxiosError } from "axios";

/* =====================
   SCHEMA
===================== */
const ticketSchema = z.object({
  name: z.string().min(1, "Ticket name is required."),
  price: z.coerce.number().min(0, "Price must be 0 or more."),
  quota: z.coerce.number().int().min(1, "Quota must be at least 1."),
});

const formSchema = z
  .object({
    title: z.string().min(5, "Title must be at least 5 characters."),
    category_id: z.coerce.number().int().min(1, "Category is required."),
    description: z.string().min(10, "Description must be at least 10 characters."),
    startDate: z.string().min(1, "Start date is required."),
    endDate: z.string().min(1, "End date is required."),
    location: z.string().min(1, "Location is required."),
    image: z.instanceof(File, { message: "Image is required." }),
    tickets: z.array(ticketSchema).min(1, "At least 1 ticket type is required."),
  })
  .refine((data) => new Date(data.endDate) >= new Date(data.startDate), {
    message: "End date must be after start date",
    path: ["endDate"],
  });

type FormInput = z.input<typeof formSchema>;
type FormValues = z.output<typeof formSchema>;

function toISOFromDatetimeLocal(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toISOString();
}

const WritePage = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  /* =====================
     FETCH CATEGORIES
  ===================== */
  const {
    data: categories = [],
    isLoading: isLoadingCategories,
    isError: isCategoryError,
    error: categoryError,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await axiosInstance.get("/categories");
      return (res.data.data ?? []) as Category[];
    },
  });

  /* =====================
     FORM
  ===================== */
  const form = useForm<FormInput, any, FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      category_id: 0,
      description: "",
      startDate: "",
      endDate: "",
      location: "",
      image: undefined,
      tickets: [{ name: "", price: 0, quota: 1 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "tickets",
  });

  /* =====================
     MUTATION
  ===================== */
  const { mutateAsync: write, isPending } = useMutation({
    mutationFn: async (data: FormValues) => {
      const token = (session as any)?.user?.accessToken;
      if (!token) {
        throw new Error("No access token. Please login again.");
      }

      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("start_date", toISOFromDatetimeLocal(data.startDate));
      formData.append("end_date", toISOFromDatetimeLocal(data.endDate));
      formData.append("location", data.location);
      formData.append("image", data.image);
      formData.append("category_id", String(data.category_id));
      formData.append("tickets", JSON.stringify(data.tickets));

      await axiosInstance.post("/events", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    },
    onSuccess: () => {
      toast.success("Create Event success!");
      queryClient.invalidateQueries({ queryKey: ["events"] });
      router.push("/");
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error(error.response?.data?.message ?? "Something went wrong!");
    },
  });

  async function onSubmit(data: FormValues) {
    await write(data);
  }

  /* =====================
     UI
  ===================== */
  return (
    <div className="container mx-auto max-w-7xl p-4">
      <form id="form-write" onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>

          {/* TITLE */}
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Event Name</FieldLabel>
                <Input {...field} placeholder="Event name" />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* CATEGORY */}
          <Controller
            name="category_id"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Category</FieldLabel>
                <select
                  className="w-full rounded-md border px-3 py-2"
                  value={Number(field.value)}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  disabled={isLoadingCategories || isCategoryError}
                >
                  <option value={0} disabled>
                    Select category
                  </option>
                  {categories.map((c) => (
                    <option key={c.category_id} value={c.category_id}>
                      {c.category_name}
                    </option>
                  ))}
                </select>

                {isCategoryError && (
                  <p className="text-sm text-red-500">
                    {(categoryError as any)?.message ?? "Failed to load categories"}
                  </p>
                )}

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* DESCRIPTION */}
          <Controller
            name="description"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Description</FieldLabel>
                <Textarea {...field} />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* DATE */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Controller
              name="startDate"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Start Date</FieldLabel>
                  <Input type="datetime-local" {...field} />
                  {fieldState.error && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="endDate"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>End Date</FieldLabel>
                  <Input type="datetime-local" {...field} />
                  {fieldState.error && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          </div>

          {/* LOCATION */}
          <Controller
            name="location"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Location</FieldLabel>
                <Input {...field} />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* IMAGE */}
          <Controller
            name="image"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Thumbnail Image</FieldLabel>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => field.onChange(e.target.files?.[0])}
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* TICKETS */}
          <Field>
            <div className="flex justify-between">
              <FieldLabel>Ticket Types</FieldLabel>
              <Button
                type="button"
                variant="outline"
                onClick={() => append({ name: "", price: 0, quota: 1 })}
              >
                <Plus size={16} /> Add Ticket
              </Button>
            </div>

            <div className="mt-4 space-y-4">
              {fields.map((f, index) => (
                <div key={f.id} className="rounded border p-4">
                  <div className="flex justify-between">
                    <p className="font-semibold">Ticket #{index + 1}</p>
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => remove(index)}
                        className="text-red-600"
                      >
                        <Trash2 size={16} /> Remove
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Field>

          <Button type="submit" disabled={isPending}>
            {isPending ? "Loading..." : "Submit"}
          </Button>
        </FieldGroup>
      </form>
    </div>
  );
};

export default WritePage;
