//
//  ContentView.swift
//  FruitDetailAPI
//
//  Created by Saurabh Goyal on 25/08/26.
//

import SwiftUI

struct FruitsView: View {
    @State private var fruitViewModel = FruitViewModel()
    var body: some View {
        ScrollView {
            VStack(alignment:.center) {
                if fruitViewModel.fruitDetails.isEmpty {
                    ProgressView()
                        .tint(.black)
                        .controlSize(.large)
                } else {
                    ForEach(fruitViewModel.fruitDetails, id: \.id) { firstFruit in
                        Text(firstFruit.name)
                            .font(.largeTitle)
                            .bold()
                            .foregroundColor(.red)
                        HStack {
                            Text("Fruit Family :").bold()
                            Text(firstFruit.family).bold()
                        }
                        HStack {
                            Text("Genus Type :").bold()
                            Text(firstFruit.genus).bold()
                        }
                        Text("Nutritions Provided")
                            .font(.title3)
                            .bold()
                            .foregroundColor(.green)
                        HStack {
                            Text("Calories").bold()
                            Text(String(firstFruit.nutritions.calories)).bold()
                        }
                        HStack {
                            Text("Fats").bold()
                            Text(String(firstFruit.nutritions.fat)).bold()
                        }
                        HStack {
                            Text("Sugar").bold()
                            Text(String(firstFruit.nutritions.sugar)).bold()
                        }
                        HStack {
                            Text("Carbs").bold()
                            Text(String(firstFruit.nutritions.carbohydrates)).bold()
                        }
                        HStack {
                            Text("Protein").bold()
                            Text(String(firstFruit.nutritions.protein)).bold()
                        }
                        Divider()
                        Spacer()
                    }
                }
            }
            .padding()
            .task {
                fruitViewModel.callFruitAPI()
            }
        }
    }
}

#Preview {
    FruitsView()
}
