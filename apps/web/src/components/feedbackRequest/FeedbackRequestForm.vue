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
import { ref } from "vue";

const errorMessage = ref<string>();
const successMessage = ref<string>();

const formSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  telephone: z.string().refine(
    (value) => {
      const phoneRegex =
        /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im;

      const validationResult = phoneRegex.test(value);
      if (!validationResult) return false;
      return true;
    },
    {
      message: "Invalid telephone number",
    },
  ),
  message: z.string(),
});

export type FormData = z.infer<typeof formSchema>;

const form = useForm({
  defaultValues: {
    name: "",
    email: "",
    telephone: "",
    message: "",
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
		}
  },
  onSubmit: async (data) => {
    console.log(data);
    errorMessage.value = "Спасибо за отзыв!";
		successMessage.value = "Спасибо за отзыв!";
		form.reset();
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
          <FieldLabel :for="field.name">Имя</FieldLabel>
          <Input
            :id="field.name"
            :name="field.name"
            :model-value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange($event.target.value)"
            :aria-invalid="isInvalid(field)"
            placeholder="Имя"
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
          <FieldLabel :for="field.name">Электронная почта</FieldLabel>
          <Input
            :id="field.name"
            :name="field.name"
            :model-value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange($event.target.value)"
            :aria-invalid="isInvalid(field)"
            placeholder="test@example.com"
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
          <FieldLabel :for="field.name">Номер телефона</FieldLabel>
          <Input
            :id="field.name"
            :name="field.name"
            :model-value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange($event.target.value)"
            :aria-invalid="isInvalid(field)"
            placeholder="+7 (495) 123-45-67"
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
          <FieldLabel :for="field.name">Сообщение</FieldLabel>
          <Textarea
            :id="field.name"
            :name="field.name"
            :model-value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange($event.target.value)"
            :aria-invalid="isInvalid(field)"
            placeholder="Ваше сообщение"
            class="min-h-[120px]"
          />
					<FieldDescription>
						Вы можете указать в каких мессенджерах вы хотите связаться.
					</FieldDescription>
          <FieldError
            v-if="isInvalid(field)"
            :errors="field.state.meta.errors"
          />
        </Field>
      </form.Field>
      <form.Subscribe>
        <template v-slot="{ canSubmit }">
          <Field>
            <Button type="submit" :disabled="!canSubmit">Отправить</Button>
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
