//
//  HttpUtility.swift
//  FruitDetailAPI
//
//  Created by Saurabh Goyal on 25/08/26.
//

import Foundation


final class HttpUtility {
    static let shared = HttpUtility()
    private init() {}
    
    func getData<T: Decodable>(request: URLRequest) async throws -> T {
        let (data, response) = try await URLSession.shared.data(for: request)
        
        guard let httpResponse = response as? HTTPURLResponse,
              (200...299).contains(httpResponse.statusCode)
        else {
            throw AppError.invalidResponse
        }
        do {
            return try JSONDecoder().decode(T.self, from: data)
        } catch {
            throw AppError.decodingFailed
        }
    }
}

