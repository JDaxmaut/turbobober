<script setup lang="ts">
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useForm } from "@tanstack/vue-form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { m } from "@/paraglide/messages";
import { localizeHref } from "@/paraglide/runtime";
import { ref } from "vue";
import { createCmsSdk } from "@/lib/create-cms-sdk";

const errorMessage = ref<string>();
const successMessage = ref<string>();

const formSchema = z.object({
  name: z.string().min(1, { message: m.feedback_form_name_required() }),
  email: z.email({ message: m.feedback_form_email_invalid() }),
  telephone: z
    .string()
    .min(1, { message: m.feedback_form_phone_required() })
    .refine(
      (value) => {
        const phoneRegex =
          /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im;

        if (!value.trim()) {
          return true;
        }

        const validationResult = phoneRegex.test(value);
        if (!validationResult) return false;
        return true;
      },
      {
        message: m.feedback_form_phone_invalid(),
      },
    ),
  message: z
    .string({ message: m.feedback_form_message_required() })
    .max(1000, { message: m.feedback_form_message_max() }),
  consent: z
    .boolean()
    .refine((value) => value, { message: m.feedback_form_consent_required() }),
});

export type FormData = z.infer<typeof formSchema>;

const sdk = createCmsSdk();

async function createFeedbackRequest(data: FormData): Promise<boolean> {
  try {
    await sdk.create({
      collection: "feedback-request",
      data: {
        Name: data.name,
        Email: data.email,
        Telephone: data.telephone,
        Message: data.message,
      },
    });
    successMessage.value = m.feedback_form_success();
    return true;
  } catch (error) {
    console.error(error);
    errorMessage.value = m.feedback_form_error();
    return false;
  }
}

const form = useForm({
  defaultValues: {
    name: "",
    email: "",
    telephone: "",
    message: "",
    consent: false,
  },
  validators: {
    onSubmit: formSchema,
    onChange: () => {
      if (errorMessage.value) {
        errorMessage.value = "";
      }
      if (successMessage.value) {
        successMessage.value = "";
      }
    },
  },
  onSubmit: async ({ value }) => {
    const result = await createFeedbackRequest(value);
    if (result) {
      form.reset();
    }
  },
});

function isInvalid(field: any) {
  return field.state.meta.isTouched && !field.state.meta.isValid;
}
</script>

<template>
  <form @submit.prevent="form.handleSubmit">
    <FieldGroup>
      <form.Field name="name" #default="{ field }">
        <Field :data-invalid="isInvalid(field)">
          <FieldLabel :for="field.name">
            {{ m.feedback_form_name_label() }}
          </FieldLabel>
          <Input
            :id="field.name"
            :name="field.name"
            :model-value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange($event.target.value)"
            :aria-invalid="isInvalid(field)"
            :placeholder="m.feedback_form_name_placeholder()"
            autocomplete="off"
          />
          <FieldError
            v-if="isInvalid(field)"
            :errors="field.state.meta.errors"
          />
        </Field>
      </form.Field>
      <form.Field name="email" #default="{ field }">
        <Field :data-invalid="isInvalid(field)">
          <FieldLabel :for="field.name">
            {{ m.feedback_form_email_label() }}
          </FieldLabel>
          <Input
            :id="field.name"
            :name="field.name"
            :model-value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange($event.target.value)"
            :aria-invalid="isInvalid(field)"
            :placeholder="m.feedback_form_email_placeholder()"
            type="email"
            autocomplete="off"
          />
          <FieldError
            v-if="isInvalid(field)"
            :errors="field.state.meta.errors"
          />
        </Field>
      </form.Field>
      <form.Field name="telephone" #default="{ field }">
        <Field :data-invalid="isInvalid(field)">
          <FieldLabel :for="field.name">
            {{ m.feedback_form_phone_label() }}
          </FieldLabel>
          <Input
            :id="field.name"
            :name="field.name"
            :model-value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange($event.target.value)"
            :aria-invalid="isInvalid(field)"
            :placeholder="m.feedback_form_phone_placeholder()"
            autocomplete="off"
          />
          <FieldError
            v-if="isInvalid(field)"
            :errors="field.state.meta.errors"
          />
        </Field>
      </form.Field>
      <form.Field name="message" #default="{ field }">
        <Field :data-invalid="isInvalid(field)">
          <FieldLabel :for="field.name">
            {{ m.feedback_form_message_label() }}
          </FieldLabel>
          <Textarea
            :id="field.name"
            :name="field.name"
            :model-value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange($event.target.value)"
            :aria-invalid="isInvalid(field)"
            :placeholder="m.feedback_form_message_placeholder()"
            class="min-h-[120px]"
          />
          <FieldDescription>
            {{ m.feedback_form_message_help() }}
          </FieldDescription>
          <FieldError
            v-if="isInvalid(field)"
            :errors="field.state.meta.errors"
          />
        </Field>
      </form.Field>
      <form.Field name="consent" #default="{ field }">
        <Field :data-invalid="isInvalid(field)">
          <div class="flex items-start gap-3">
            <Checkbox
							class="mt-1"
              :id="field.name"
              :name="field.name"
              :model-value="field.state.value"
              @update:model-value="(value) => field.handleChange(value === true)"
              @blur="field.handleBlur"
              :aria-invalid="isInvalid(field)"
            />
            <FieldLabel :for="field.name" class="text-sm font-normal leading-6">
              <span class="inline">
                {{ m.feedback_form_consent_text() }}
                <a
                  class="inline-link text-primary p-0"
                  :href="localizeHref('/user-agreement')"
                >{{ m.feedback_form_consent_link() }}</a>.
              </span>
            </FieldLabel>
          </div>
          <FieldError
            v-if="isInvalid(field)"
            :errors="field.state.meta.errors"
          />
        </Field>
      </form.Field>
      <form.Subscribe>
        <template v-slot="{ canSubmit }">
          <Field>
            <Button type="submit" :disabled="!canSubmit">
              {{ m.feedback_form_submit() }}
            </Button>
            <FieldError v-if="errorMessage">{{ errorMessage }}</FieldError>
          </Field>
        </template>
      </form.Subscribe>
      <Field>
        <em v-if="successMessage">{{ successMessage }}</em>
      </Field>
    </FieldGroup>
  </form>
</template>
