<script lang="ts" setup>
  import { Icon } from "@iconify/vue";
  import { $api } from "@lib";
  import { Button } from "@shared/components/button";
  import { Card, CardContent } from "@shared/components/card";
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@shared/components/dropdown-menu";
  import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@shared/components/form";
  import { Input } from "@shared/components/input";
  import { Label } from "@shared/components/label";
  import { Separator } from "@shared/components/separator";
  import { useToast } from "@shared/components/toast";
  import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@shared/components/tooltip";
  import {
    createShortUrlSchema,
    type CreatedShortUrl,
    type CreateShortUrlProps,
  } from "@url-shortner/core";
  import { toTypedSchema } from "@vee-validate/zod";
  import { useClipboard, useShare } from "@vueuse/core";
  import { useQRCode } from "@vueuse/integrations/useQRCode";
  import { useForm } from "vee-validate";
  import { computed, ref, watch } from "vue";

  const validationSchema = toTypedSchema(createShortUrlSchema);

  const loading = ref<boolean>(false);
  const shortUrl = ref<string>("");

  const { handleSubmit, resetForm } = useForm<Partial<CreateShortUrlProps>>({
    name: "url-form",
    validationSchema,
    initialValues: {
      url: undefined,
    },
  });

  const { toast } = useToast();

  const qrcode = useQRCode(shortUrl, {
    scale: 8,
    margin: 2,
  });

  const {
    copy,
    copied,
    isSupported: clipboardIsSupported,
  } = useClipboard({ source: shortUrl });

  const { share, isSupported: shareIsSupported } = useShare();

  const urlInputDisabled = computed(
    () => loading.value || Boolean(shortUrl.value)
  );

  const onSubmit = handleSubmit(async (values) => {
    try {
      loading.value = true;

      const { data } = await $api.post<CreatedShortUrl>("/v1/shorten", values);

      shortUrl.value = data.shortUrl;
    } catch (error) {
    } finally {
      loading.value = false;
    }
  });

  const onClickDownload = () => {
    const link = document.createElement("a");
    link.href = qrcode.value;
    link.download = "qr-code.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const onClickShortenOther = () => {
    shortUrl.value = "";
    resetForm();
  };

  watch(copied, (value) => {
    if (value) {
      toast({
        description: "Url copiada!",
      });
    }
  });
</script>

<template>
  <div class="h-dvh w-dvw flex items-center justify-center">
    <Card class="w-1/2 md:w-1/5 max-w-md">
      <CardContent class="gap-6 flex flex-col w-full">
        <form
          id="url-short-form"
          class="gap-6 flex flex-col"
          @submit="onSubmit"
        >
          <FormField v-slot="{ componentField }" name="url">
            <FormItem>
              <FormLabel> Insira o URL de destino </FormLabel>
              <FormControl>
                <Input
                  id="url"
                  type="text"
                  v-bind="componentField"
                  placeholder="http://example.com/url-longa"
                  :disabled="urlInputDisabled"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>
        </form>
        <template v-if="shortUrl">
          <Separator />
          <div class="w-full">
            <Label class="mb-2"> QR Code </Label>
            <img
              :src="qrcode"
              alt="QR code url encurtada"
              class="w-full aspect-square"
            />
          </div>
          <div class="w-full">
            <Label class="mb-2"> URL encurtada </Label>
            <div class="flex gap-2">
              <Input name="shortUrl" v-model="shortUrl" readonly />
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger as-child>
                    <Button
                      v-if="clipboardIsSupported"
                      variant="outline"
                      @click="copy()"
                    >
                      <Icon icon="lucide:copy" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Add to library</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
          <Separator />
        </template>
        <div class="flex gap-2 items-center w-full">
          <Button
            v-if="!shortUrl"
            type="submit"
            form="url-short-form"
            class="w-fit ml-auto"
            :disabled="loading"
            >Encurtar</Button
          >
          <div class="flex gap-2 justify-between items-center w-full" v-else>
            <DropdownMenu>
              <DropdownMenuTrigger as-child>
                <Button variant="outline">
                  <Icon icon="lucide:ellipsis-vertical" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent class="w-42">
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    class="flex items-center justify-between"
                    @click="onClickDownload"
                  >
                    <span>Salvar QR code</span>
                    <Icon icon="lucide:download" class="opacity-40" />
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    v-if="shareIsSupported"
                    class="flex items-center justify-between"
                    @click="share({ url: shortUrl })"
                  >
                    <span>Compartilhar URL</span>
                    <Icon icon="lucide:share-2" class="opacity-40" />
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button type="button" class="w-fit" @click="onClickShortenOther">
              Encurtar outro link
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
