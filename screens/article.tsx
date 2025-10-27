import { Alert } from "react-native";
import { ScrollView, Image, Box, Text, VStack, Button, Divider } from "native-base";

const Article = () => {
    const buttonHandler = () => {
        Alert.alert("Button Handler");
    };

    return (
        <ScrollView>
            <Image
                source={{
                    uri:
                        "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/logo-telkom-university- surabaya - color - 300x133.png?lossy=2&strip=1&webp=1",
                }}
                alt="Logo Telkom" h={100} resizeMode="contain" my="15px"
            />
            <Box px="15px" py="20px" bg="coolGray.100" >
                <Text fontSize="2xl" fontWeight="bold" >
                    Solusi Inovatif Penurunan Angka Stunting, Mahasiswa Telkom University
                    Sabet Penghargaan di Innovillage 2023
                </Text>
            </Box>
            <Box p="15px" >
                <VStack space={2.5}>
                    <Image
                        source={{
                            uri:
                                "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/Innovillage-2023-1200x600.jpeg ? lossy = 2 & strip=1 & webp=1",
                        }}
                        alt="Innovillage 2023" h={220}
                        resizeMode="contain"
                    />
                    <Text>
                        <Text bold>Surabaya, Maret 2024</Text> -
                        Gelombang kebanggaan kembali datang bagi Telkom University Surabaya,
                        tim mahasiswa Telkom University Surabaya yang menamakan diri mereka
                        Connect Care Pediatrics berhasil meraih prestasi gemilang dalam
                        kompetisi Innovillage 2023...
                    </Text>
                    <Text>
                        Melalui inovasi proyek berjudul "Pembuatan IoT dan Perancangan Website
                        'Connect Pediatrics' Untuk Monitoring Kesehatan Balita pada Posyandu",
                        tim yang digawangi oleh Rendy Adi Fatma Saputra...
                    </Text>
                    <Text>
                        "Proyek ini fokus pada penurunan angka stunting dengan menghadirkan
                        solusi inovatif berupa alat IoT yang terintegrasi dengan website. Alat
                        ini tidak hanya mengukur berat badan dan tinggi badan balita...
                    </Text>
                    <Text>
                        Sementara itu, anggota tim lainnya berbagi pengalaman yang menurutnya
                        berkesan selama menjalankan proyek, "Program Innovillage ini seru dan
                        memotivasi. Kami banyak keluar dari zona nyaman...
                    </Text>
                    <Text>
                        Keberhasilan tim mahasiswa Connect Care Pediatrics ini bukan hanya
                        sekadar pencapaian dalam sebuah kompetisi, melainkan bukti nyata
                        kemampuan mereka dalam menerapkan pengetahuan...
                    </Text>
                    <Text>
                        Detail menarik dari proyek innovillage ini bisa langsung dilihat di
                        Instagram connectcare.pediatrics
                    </Text>
                    <Text bold>Surabaya, Maret 2024</Text>
                </VStack>

                <Divider bg="gray.400" mt={2.5} />

                <Button onPress={buttonHandler} mt={5}>
                    Share
                </Button>

                <Box h="70px" />
            </Box>
        </ScrollView>
    );
};


export default Article;