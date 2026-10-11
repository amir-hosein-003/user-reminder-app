import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { colors } from "../../theme";
import { Input } from "@/components/ui/Input";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddUserFormFields, addUserSchema } from "@/lib/formValidation";
import { useCreateUser } from "@/hooks/useCreateUser";
import { useQueryClient } from "@tanstack/react-query";

export default function Index() {
  const createUserMutation = useCreateUser();
  const queryClient = useQueryClient();

  const {
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm<AddUserFormFields>({
    resolver: zodResolver(addUserSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      birthDate: "",
      phone: "",
      email: "",
    },
  });

  const onSubmit = (data: AddUserFormFields) => {
    console.log(data);
    createUserMutation.mutate(data, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
        reset();
      },
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>افزودن کاربر جدید</Text>
      <Controller
        control={control}
        name="firstName"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.firstName?.message}
            label="نام"
            placeholder="مثال: امیرحسین"
          />
        )}
      />
      <Controller
        control={control}
        name="lastName"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.lastName?.message}
            label="نام خانوادگی"
            placeholder="مثال: کنعانی"
          />
        )}
      />
      <Controller
        control={control}
        name="birthDate"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.birthDate?.message}
            label="تاریخ تولد"
            placeholder="مثال: 20-01-1382"
            keyboardType="number-pad"
          />
        )}
      />
      <Controller
        control={control}
        name="phone"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.phone?.message}
            label="شماره تماس"
            placeholder="مثال: 09123456789"
            keyboardType="phone-pad"
          />
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.email?.message}
            label="ایمیل"
            placeholder="مثال: example@gmail.com"
          />
        )}
      />
      <Pressable onPress={handleSubmit(onSubmit)} style={styles.submitBtn}>
        {createUserMutation.isPending ? (
          <ActivityIndicator size={"small"} color={colors.white} />
        ) : (
          <Text style={styles.btnText}>ثبت</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingTop: 32 },
  title: {
    fontSize: 24,
    textAlign: "center",
    fontFamily: "Peyda-SemiBold",
    marginVertical: 16,
  },
  submitBtn: {
    width: "100%",
    height: 48,
    backgroundColor: colors.primary,
    padding: 4,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
  btnText: {
    fontSize: 18,
    fontFamily: "Peyda-Regular",
    color: colors.white,
  },
});
