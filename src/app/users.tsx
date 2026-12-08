import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  Dimensions,
} from "react-native";
import React, { useCallback, useRef, useState } from "react";
import { useGetUsers } from "@/hooks/useGetUsers";
import { colors } from "../../theme";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { AppBottomSheet } from "@/components/ui/bottom-sheet";
import { Input } from "@/components/ui/Input";
import { Controller, useForm } from "react-hook-form";
import {
  ReminderFormField,
  ReminderFormInput,
  reminderFormSchema,
} from "@/lib/reminderFormValidation";
import { zodResolver } from "@hookform/resolvers/zod";
import moment from "moment-jalaali";
import { useCreateMessage } from "@/hooks/useCreateMessage";
import UserCard from "@/components/userCard";
import { User } from "@/lib/types";
import { useQueryClient } from "@tanstack/react-query";
import { useMessageStatusSocket } from "@/hooks/useMessageStatusSocket";

const { height: screenHeight } = Dimensions.get("window");

const users = () => {
  const [userId, setUserId] = useState<string>("");
  const sheetRef = useRef<BottomSheet>(null);

  const queryClient = useQueryClient();

  const { data, isLoading } = useGetUsers();
  const createMessageMutation = useCreateMessage();
  useMessageStatusSocket();

  const openSheet = useCallback((userId: string) => {
    setUserId(userId);
    sheetRef.current?.expand();
  }, []);

  const {
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm<ReminderFormInput, any, ReminderFormField>({
    resolver: zodResolver(reminderFormSchema),
    defaultValues: {
      date: "",
      time: "",
      message: "",
    },
  });

  const onSubmit = (data: ReminderFormField) => {
    const { date, time, message } = data;

    const [year, month, day] = date.split("-");

    const jalaliDate = `${year}/${month}/${day} ${time}`;

    const reminderDate = moment(jalaliDate, "jYYYY/jMM/jDD HH:mm", true);

    if (!reminderDate.isValid()) {
      console.log("تاریخ شمسی معتبر نیست");
      return;
    }

    const payload = {
      userId,
      scheduledAt: reminderDate.toISOString(),
      message,
    };

    console.log(payload);

    if (!userId) return;

    createMessageMutation.mutate(payload, {
      onSuccess: (data) => {
        console.log(data);
        queryClient.invalidateQueries({ queryKey: ["users"] });
        reset();
        setUserId("");
      },
    });
  };

  return (
    <ScrollView style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          padding: 16,
          paddingTop: 32,
        }}
      >
        <Text style={styles.title}>لیست کاربران</Text>
        {isLoading ? (
          <View style={styles.loading}>
            <ActivityIndicator size={"large"} color={colors.primary} />
          </View>
        ) : data.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>کاربری وجود ندارد.</Text>
          </View>
        ) : (
          <View style={{ height: screenHeight - 150 }}>
            {data.map((user: User, index: number) => (
              <UserCard user={user} openSheet={openSheet} key={index} />
            ))}
          </View>
        )}
      </View>

      <AppBottomSheet ref={sheetRef}>
        <BottomSheetScrollView
          contentContainerStyle={styles.sheetContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>افزودن یادآوری</Text>
          <View>
            <Controller
              control={control}
              name="date"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value as string}
                  error={errors.date?.message}
                  label="تاریخ"
                  placeholder="مثال: 19-07-1405"
                />
              )}
            />
            <Controller
              control={control}
              name="time"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value as string}
                  error={errors.time?.message}
                  label="ساعت"
                  placeholder="مثال: 15:30"
                />
              )}
            />
            <Controller
              control={control}
              name="message"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  multiline
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.message?.message}
                  style={styles.textArea}
                  label="پیام"
                  placeholder="متن پیام خود را وارد کنید."
                />
              )}
            />

            <Pressable
              onPress={handleSubmit(onSubmit)}
              style={styles.submitBtn}
            >
              {createMessageMutation.isPending ? (
                <ActivityIndicator size={"small"} color={colors.white} />
              ) : (
                <Text style={styles.btnText}>ثبت یادآوری</Text>
              )}
            </Pressable>
          </View>
        </BottomSheetScrollView>
      </AppBottomSheet>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    height: 600,
    alignItems: "center",
    justifyContent: "center",
  },
  empty: {
    flex: 1,
    height: 600,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: { fontSize: 18, fontFamily: "Peyda-SemiBold" },
  title: {
    fontSize: 20,
    fontFamily: "Peyda-SemiBold",
    marginBottom: 16,
    textAlign: "center",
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
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  sheetContent: {
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 32,
  },
});

export default users;
