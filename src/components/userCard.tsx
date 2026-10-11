import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import React from "react";
import { colors } from "../../theme";
import { Message, User } from "@/lib/types";
import { Collapsible } from "./ui/collapsible";
import moment from "moment-jalaali";
import momentTimezone from "moment-timezone";
import { useCancelMessage } from "@/hooks/useCancelMessage";
import { useQueryClient } from "@tanstack/react-query";

interface UserCardProps {
  user: User;
  openSheet: (index: number, userId: string) => void;
}

const UserCard = ({ user, openSheet }: UserCardProps) => {
  const queryClient = useQueryClient();
  // console.log(user)
  const cancelSentMutation = useCancelMessage();

  const render = () => {
    return (
      <View style={styles.userCard}>
        <View></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.userCardName}>
            {user.firstName + " " + user.lastName}
          </Text>
          <Text style={styles.userCardPhone}>{user.phone}</Text>
        </View>
        <Pressable
          style={styles.userCardBtn}
          onPress={() => openSheet(1, user.id)}
        >
          <Text
            style={{
              color: colors.primary,
              fontFamily: "Peyda-SemiBold",
            }}
          >
            افزودن یادآوری
          </Text>
        </Pressable>
      </View>
    );
  };

  const cancelSentHandler = (messageId: string) => {
    cancelSentMutation.mutate(messageId, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
      },
    });
  };

  return (
    <Collapsible render={render()}>
      {user.messages.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyCardText}>پیامی وجود ندارد.</Text>
        </View>
      ) : (
        <View style={{ gap: 6 }}>
          {user.messages.map((msg: Message, index) => {
            const getStatus = () => {
              switch (msg.status) {
                case "PENDING":
                  return {
                    text: "در صف ارسال",
                    color: colors.warning,
                  };
                case "PROCESSING":
                  return {
                    text: "در حال ارسال",
                    color: colors.info,
                  };
                case "SENT":
                  return {
                    text: "ارسال موفق",
                    color: colors.success,
                  };
                case "FAILED":
                  return {
                    text: "ارسال ناموفق",
                    color: colors.error,
                  };
                case "CANCELLED":
                  return {
                    text: "لغو شده",
                    color: colors.error,
                  };

                default:
                  break;
              }
            };
            return (
              <View style={styles.messageCard} key={index}>
                <View style={styles.messageHeader}>
                  <Text style={styles.messageCardText}>{msg.message}</Text>
                  <Text style={styles.messageCardDate}>
                    {moment(msg.scheduledAt)
                      .format("jYYYY/jMM/jDD")
                      .toString() +
                      " - " +
                      momentTimezone(msg.scheduledAt)
                        .tz("Asia/Tehran")
                        .format("HH:mm")}
                  </Text>
                </View>
                <View
                  style={
                    msg.status === "PENDING" && {
                      flexDirection: "row",
                      justifyContent: "space-between",
                      marginTop: 8,
                    }
                  }
                >
                  <Text
                    style={[
                      styles.messageStatus,
                      { color: getStatus()?.color },
                    ]}
                  >
                    {getStatus()?.text}
                  </Text>

                  {msg.status === "PENDING" && (
                    <Pressable
                      style={{
                        paddingHorizontal: 12,
                        borderWidth: 1,
                        borderColor: colors.error,
                        borderRadius: 6,
                      }}
                      onPress={() => cancelSentHandler(msg.id)}
                    >
                      {cancelSentMutation.isPending ? (
                        <ActivityIndicator
                          size={"small"}
                          color={colors.error}
                        />
                      ) : (
                        <Text
                          style={[
                            styles.messageStatus,
                            { color: colors.error },
                          ]}
                        >
                          لغو ارسال
                        </Text>
                      )}
                    </Pressable>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      )}
    </Collapsible>
  );
};

const styles = StyleSheet.create({
  userCard: {
    height: 110,
    marginBottom: 8,
    borderRadius: 6,
    backgroundColor: colors.background,
    margin: 6,
    padding: 6,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    direction: "rtl",
  },
  userCardName: {
    fontFamily: "Peyda-SemiBold",
    fontSize: 18,
  },
  userCardPhone: {
    fontFamily: "Peyda-Regular",
    fontSize: 16,
  },
  userCardBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 6,
    borderRadius: 8,
    fontFamily: "Peyda-SemiBold",
  },
  emptyCard: {
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#e0e0e0",
    borderRadius: 6,
  },
  emptyCardText: {
    fontFamily: "Peyda-SemiBold",
  },
  messageCard: {
    width: "100%",
    backgroundColor: colors.white,
    padding: 8,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#e0e0e0",
  },
  messageHeader: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
  },
  messageCardText: {
    textAlign: "right",
    fontFamily: "Peyda-Regular",
    // backgroundColor: colors.primary,
    width: 215,
  },
  messageCardDate: {
    fontFamily: "Peyda-Regular",
    textAlign: "left",
  },
  messageStatus: {
    textAlign: "left",
    fontFamily: "Peyda-SemiBold",
  },
});

export default UserCard;
