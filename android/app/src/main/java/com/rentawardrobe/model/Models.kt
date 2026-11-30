package com.rentawardrobe.model

enum class OutfitGender { Men, Women }
enum class OutfitCategory { Suits, Blazers, Dresses, Shirts, Sets }
enum class RentalStatus { Upcoming, Active, Completed, Cancelled }

data class Outfit(
    val id: String,
    val name: String,
    val gender: OutfitGender,
    val category: OutfitCategory,
    val pricePerDay: Int,
    val deposit: Int,
    val condition: String,
    val availabilityLabel: String,
    val sizes: List<String>,
    val defaultSize: String,
    val description: String,
    val bookedNovDays: List<Int> = emptyList(),
    val featured: Boolean = false,
    val recentlyAdded: Boolean = false,
    val presentationPick: Boolean = false
)

data class Rental(
    val id: String,
    val reference: String,
    val outfitId: String,
    val outfitName: String,
    val size: String,
    val days: Int,
    val dateRangeLabel: String,
    val collectDateLabel: String,
    val returnByLabel: String,
    val daysLeftLabel: String? = null,
    val whereLabel: String,
    val rentalFee: Int,
    val deposit: Int,
    val totalPaid: Int,
    val status: RentalStatus
)

object MockData {
    val outfits = listOf(
        Outfit(
            id = "charcoal-suit",
            name = "Charcoal two-piece suit",
            gender = OutfitGender.Men,
            category = OutfitCategory.Suits,
            pricePerDay = 9500,
            deposit = 14500,
            condition = "Excellent · worn 6 times",
            availabilityLabel = "Next free Tue 17 Nov",
            sizes = listOf("38", "40", "42", "44"),
            defaultSize = "40",
            description = "Wool-blend single-breasted jacket with straight trousers. Notch lapel, two buttons, half-lined.",
            bookedNovDays = listOf(10, 11, 12, 13, 14, 15, 16, 23, 24, 25),
            featured = true
        ),
        Outfit(
            id = "navy-corporate-suit",
            name = "Navy corporate suit",
            gender = OutfitGender.Men,
            category = OutfitCategory.Suits,
            pricePerDay = 10500,
            deposit = 15750,
            condition = "Excellent · worn 4 times",
            availabilityLabel = "Next free Sat 14 Nov",
            sizes = listOf("38", "40", "42", "44", "46"),
            defaultSize = "42",
            description = "Structured deep navy two-piece suit tailored for panel interviews.",
            featured = true
        ),
        Outfit(
            id = "white-formal-shirt",
            name = "White formal shirt",
            gender = OutfitGender.Men,
            category = OutfitCategory.Shirts,
            pricePerDay = 2000,
            deposit = 3000,
            condition = "Like new condition",
            availabilityLabel = "Available from tomorrow",
            sizes = listOf("S", "M", "L", "XL"),
            defaultSize = "M",
            description = "Crisp 100% cotton poplin formal shirt.",
            featured = true,
            presentationPick = true
        ),
        Outfit(
            id = "slate-grey-suit",
            name = "Slate grey slim suit",
            gender = OutfitGender.Men,
            category = OutfitCategory.Suits,
            pricePerDay = 12000,
            deposit = 18000,
            condition = "Like new · worn 2 times",
            availabilityLabel = "Available from tomorrow",
            sizes = listOf("38", "40", "42", "44"),
            defaultSize = "40",
            description = "Contemporary slate grey slim-fit suit.",
            recentlyAdded = true
        ),
        Outfit(
            id = "wine-wrap-midi-dress",
            name = "Wine wrap midi dress",
            gender = OutfitGender.Women,
            category = OutfitCategory.Dresses,
            pricePerDay = 7500,
            deposit = 11250,
            condition = "Excellent · worn 3 times",
            availabilityLabel = "Available from tomorrow",
            sizes = listOf("UK 8", "UK 10", "UK 12", "UK 14"),
            defaultSize = "UK 10",
            description = "Burgundy wrap-style midi dress.",
            recentlyAdded = true
        )
    )
}
