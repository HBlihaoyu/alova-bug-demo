import { View, Text } from "@tarojs/components";
import { useLoad } from "@tarojs/taro";
import "./index.scss";
import { useRequest } from "alova/client";
import { alovaInstance } from "../../api";

export default function Index() {
  useLoad(() => {
    console.log("Page loaded.");
  });
  // 使用 useRequest 来发送请求，不能用
  // const { data } = useRequest(alovaInstance.Get("https://www.baidu.com"));
  // console.log(data);

  // 不使用 alovaInstance 来发送请求，可以使用
  alovaInstance.Get("https://www.baidu.com").then((res) => {
    console.log(res);
  });

  return (
    <View className="index">
      <Text>Hello world!</Text>
    </View>
  );
}
