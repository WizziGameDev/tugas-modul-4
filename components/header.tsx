import React from "react";
import { Box, HStack, Pressable, Image } from "native-base";

type HeaderProps = {
    onMenuPress: () => void;
};

const Header = ({ onMenuPress }: HeaderProps) => {
    return (
        <Box bg="#000000" pt={10}>
            <HStack bg="#AA0002" px={4} py={3} alignItems="center" justifyContent="space-between" >
                <Pressable onPress={onMenuPress}>
                    <Image source={require("../assets/menu.png")} alt="Menu" width={4.5} height={4.5} resizeMode="contain" />
                </Pressable>

                <HStack space={3} alignItems="center">
                    <Image source={require("../assets/facebook.png")} alt="Facebook" width={9} height={4} resizeMode="contain"/>
                    <Image source={require("../assets/youtube.png")} alt="YouTube" width={9} height={4} resizeMode="contain" />
                    <Image source={require("../assets/twitter.png")} alt="Twitter" width={9} height={4} resizeMode="contain" />
                    <Image source={require("../assets/search.png")} alt="Search" width={9} height={4} resizeMode="contain" />
                </HStack>
            </HStack>
        </Box>
    );
};

export default Header;
